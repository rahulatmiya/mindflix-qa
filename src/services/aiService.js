// aiService.js
// A centralized service to handle API calls to Groq and Gemini.

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY?.trim();
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY?.trim();

export const generateAIResponse = async (prompt, modelPreference = 'groq', isJson = false, base64Image = null) => {
  // If an image is provided, force Gemini because it has native multimodal vision support
  if (base64Image) {
    if (GEMINI_API_KEY && GEMINI_API_KEY !== 'your_actual_gemini_api_key_here') {
      return await callGeminiAPI(prompt, isJson, base64Image);
    }
    console.warn("Vision requested but Gemini key missing. Simulating response.");
    return await simulateResponse(prompt, isJson);
  }

  // If the user selected Groq and the key exists
  if (modelPreference === 'groq' && GROQ_API_KEY && GROQ_API_KEY !== 'your_actual_groq_api_key_here') {
    return await callGroqAPI(prompt, isJson);
  } 
  
  // If the user selected Gemini, or Groq failed/missing key
  if (modelPreference === 'gemini' && GEMINI_API_KEY && GEMINI_API_KEY !== 'your_actual_gemini_api_key_here') {
    return await callGeminiAPI(prompt, isJson, null);
  }

  // Fallback if no keys are provided (simulates the old MVP behavior)
  console.warn("No valid API keys found. Returning simulated response.");
  return await simulateResponse(prompt, isJson);
};

const callGroqAPI = async (prompt, isJson) => {
  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'user', content: prompt }],
        response_format: isJson ? { type: "json_object" } : undefined,
        temperature: 0.2
      })
    });

    if (!response.ok) {
      throw new Error(`Groq API Error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0].message.content;
    return isJson ? JSON.parse(content) : content;

  } catch (error) {
    console.error("Groq Call Failed:", error);
    throw error;
  }
};

const callGeminiAPI = async (prompt, isJson, base64Image) => {
  try {
    // We append instruction to return JSON if needed since standard Gemini REST API handles it via prompt instructions
    const finalPrompt = isJson ? `${prompt}\n\nIMPORTANT: Return ONLY valid JSON format.` : prompt;
    
    const parts = [{ text: finalPrompt }];
    if (base64Image) {
      parts.push({
        inlineData: {
          mimeType: base64Image.mimeType,
          data: base64Image.data
        }
      });
    }

    let retryCount = 0;
    let response = null;
    let errorBody = '';

    while (retryCount < 3) {
      // Switched to explicitly target 2.5 flash as 'latest' alias is often overloaded
      response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: [{ parts }]
        })
      });

      if (response.ok) {
        break; // Success!
      }

      errorBody = await response.text();
      // If it's a 503 or 429, wait 2 seconds and retry
      if (response.status === 503 || response.status === 429) {
        retryCount++;
        console.warn(`Gemini API overloaded. Retrying (${retryCount}/3)...`);
        await new Promise(resolve => setTimeout(resolve, 2000));
      } else {
        // Break out of loop immediately for auth errors, 404s, etc.
        throw new Error(`Gemini API Error: ${response.status} - ${errorBody}`);
      }
    }

    if (!response || !response.ok) {
      throw new Error(`Gemini API Overloaded (503). Please try again in a few minutes. - ${errorBody}`);
    }

    const data = await response.json();
    let content = data.candidates[0].content.parts[0].text;
    
    if (isJson) {
      // Clean up markdown code blocks if Gemini returns them
      content = content.replace(/\`\`\`json/g, '').replace(/\`\`\`/g, '').trim();
      return JSON.parse(content);
    }
    
    return content;

  } catch (error) {
    console.error("Gemini Call Failed:", error);
    throw error;
  }
};

const simulateResponse = async (prompt, isJson) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (isJson) {
        resolve([
          { id: 'TC001', type: 'Functional', title: 'Simulated API Warning: Please add API Keys to .env', status: 'Draft' }
        ]);
      } else {
        resolve("Simulated API Warning: Please add API Keys to your .env.local file to see real generative results.");
      }
    }, 1500);
  });
};
