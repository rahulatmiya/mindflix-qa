import { useState } from 'react';
import { Terminal, Download } from 'lucide-react';
import { useAI } from '../../context/AIContext';
import { generateAIResponse } from '../../services/aiService';

const AutomationGenerator = () => {
  const [testCase, setTestCase] = useState('');
  const [framework, setFramework] = useState('cypress');
  const [generating, setGenerating] = useState(false);
  const [output, setOutput] = useState(null);
  const { activeModel } = useAI();

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!testCase) return;
    setGenerating(true);
    
    const aiPrompt = `You are an expert QA automation engineer. Generate a ${framework} automation script for the following test case description:

"${testCase}"

Return ONLY the raw executable code. Do not include markdown blocks (like \`\`\`javascript or \`\`\`), no explanations, and no introductory text. Just the script.`;

    try {
      const aiResults = await generateAIResponse(aiPrompt, activeModel, false);
      let cleanCode = aiResults;
      if (typeof cleanCode === 'string') {
         // Clean up any potential markdown formatting the AI might still add
         cleanCode = cleanCode.replace(/^```[\w]*\n/gm, '').replace(/```$/gm, '').trim();
      }
      setOutput(cleanCode);
    } catch (error) {
      console.error("AI Error:", error);
      setOutput("// Failed to generate automation script. Please check your API connection.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Automation Code Generator</h1>
        <p>Convert plain-text test cases into executable automation scripts for Cypress, Playwright, or Selenium.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem' }}>
        <div className="card" style={{ marginBottom: 0 }}>
          <form onSubmit={handleGenerate}>
            <div className="form-group">
              <label htmlFor="framework">Testing Framework</label>
              <select 
                id="framework" 
                className="form-control"
                value={framework}
                onChange={(e) => setFramework(e.target.value)}
              >
                <option value="cypress">Cypress (JS/TS)</option>
                <option value="playwright">Playwright (JS/TS)</option>
                <option value="selenium-java">Selenium (Java)</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="testCase">Test Case Description</label>
              <textarea 
                id="testCase" 
                className="form-control" 
                rows="6" 
                placeholder="Step 1: Go to /login
Step 2: Enter email user@testmind.ai
Step 3: Enter password
Step 4: Click Login
Expected: User redirected to /dashboard"
                value={testCase}
                onChange={(e) => setTestCase(e.target.value)}
              ></textarea>
            </div>
            <button type="submit" className="btn-primary" disabled={generating}>
              <Terminal size={18} />
              {generating ? 'Writing Code...' : 'Generate Script'}
            </button>
          </form>
        </div>

        <div className="card" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ margin: 0 }}>Generated Output</h3>
            {output && (
              <button className="btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', backgroundColor: '#64748b' }}>
                <Download size={14} /> Download File
              </button>
            )}
          </div>
          
          <div style={{ 
            flex: 1, 
            backgroundColor: '#0f172a', 
            borderRadius: '0.5rem', 
            padding: '1.5rem',
            overflowY: 'auto'
          }}>
            {output ? (
              <pre style={{ color: '#e2e8f0', margin: 0, fontFamily: 'monospace', fontSize: '0.875rem', whiteSpace: 'pre-wrap' }}>
                <code>{output}</code>
              </pre>
            ) : (
              <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569' }}>
                Awaiting test case...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutomationGenerator;
