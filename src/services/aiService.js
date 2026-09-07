// aiService.js
// A centralized service to handle API calls to Groq and Gemini.

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY?.trim();

export const generateAIResponse = async (prompt, modelPreference = 'groq', isJson = false, base64Image = null) => {
  // If an image is provided but Groq doesn't natively support vision, fallback to simulated or a specific vision model if configured in future
  if (base64Image) {
    console.warn("Vision requested but standard Groq endpoints don't support multimodal yet. Simulating response.");
    return await simulateResponse(prompt, isJson);
  }

  // Use Groq
  if (GROQ_API_KEY && GROQ_API_KEY !== 'your_actual_groq_api_key_here') {
    return await callGroqAPI(prompt, isJson);
  } 

  // Fallback if no keys are provided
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
        model: 'groq/compound',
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
