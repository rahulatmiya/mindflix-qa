import { useState } from 'react';
import { Code2, Play, Copy, CheckCircle2, Sparkles } from 'lucide-react';
import { useAI } from '../../context/AIContext';
import { generateAIResponse } from '../../services/aiService';

const AutomationStudio = () => {
  const [prompt, setPrompt] = useState('');
  const [framework, setFramework] = useState('Playwright');
  const [language, setLanguage] = useState('TypeScript');
  const [generating, setGenerating] = useState(false);
  const [generatedCode, setGeneratedCode] = useState('');
  const [copied, setCopied] = useState(false);
  const { activeModel } = useAI();

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!prompt) return;
    setGenerating(true);
    setGeneratedCode('');
    
    const aiPrompt = `You are an expert QA Automation Engineer. Write a complete, executable ${framework} test script in ${language} for the following scenario:
"${prompt}"

IMPORTANT: Return ONLY the raw executable code. Do NOT wrap it in markdown code blocks (\`\`\`). Do NOT include any explanations or conversational text. Just the code.`;

    try {
      let code = await generateAIResponse(aiPrompt, activeModel, false);
      
      // Sometimes AI still wraps in markdown despite instructions, let's strip it just in case
      if (code.startsWith('\`\`\`')) {
        code = code.replace(/^\`\`\`[a-z]*\n/, '').replace(/\n\`\`\`$/, '');
      }
      
      setGeneratedCode(code.trim());
    } catch (error) {
      console.error(error);
      alert("Error generating code: " + error.message);
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = () => {
    if (!generatedCode) return;
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Automation Studio</h1>
        <p>Translate natural language into production-ready Cypress and Playwright scripts instantly.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem' }}>
        <div className="card" style={{ marginBottom: 0 }}>
          <h3>Configure Script</h3>
          <form onSubmit={handleGenerate}>
            
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', marginTop: '1rem' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>Framework</label>
                <select 
                  className="form-control" 
                  value={framework} 
                  onChange={(e) => setFramework(e.target.value)}
                  style={{ width: '100%' }}
                >
                  <option value="Playwright">Playwright</option>
                  <option value="Cypress">Cypress</option>
                </select>
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500, fontSize: '0.875rem' }}>Language</label>
                <select 
                  className="form-control" 
                  value={language} 
                  onChange={(e) => setLanguage(e.target.value)}
                  style={{ width: '100%' }}
                >
                  <option value="TypeScript">TypeScript</option>
                  <option value="JavaScript">JavaScript</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Test Scenario</label>
              <textarea 
                className="form-control" 
                rows="6" 
                placeholder="e.g. Navigate to the login page, enter 'admin' and 'password123', click login, and verify the user avatar is visible on the dashboard."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              ></textarea>
            </div>

            <button type="submit" className="btn-primary" disabled={generating || !prompt} style={{ width: '100%', justifyContent: 'center' }}>
              <Sparkles size={18} />
              {generating ? 'Writing Code...' : 'Generate Script'}
            </button>
          </form>
        </div>

        <div className="card" style={{ marginBottom: 0, padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ backgroundColor: '#1e293b', padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #334155' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#e2e8f0' }}>
              <Code2 size={18} />
              <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>
                {framework === 'Playwright' ? 'test.spec.ts' : 'test.cy.js'}
              </span>
            </div>
            <button 
              onClick={handleCopy}
              disabled={!generatedCode}
              style={{ 
                background: 'none', border: 'none', color: copied ? '#10b981' : '#94a3b8', 
                cursor: generatedCode ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', gap: '0.5rem',
                fontSize: '0.75rem', fontWeight: 600, opacity: generatedCode ? 1 : 0.5
              }}
            >
              {copied ? <CheckCircle2 size={16} /> : <Copy size={16} />}
              {copied ? 'Copied!' : 'Copy Code'}
            </button>
          </div>
          
          <div style={{ backgroundColor: '#0f172a', flex: 1, padding: '1.5rem', overflowY: 'auto' }}>
            {generatedCode ? (
              <pre style={{ color: '#e2e8f0', fontSize: '0.875rem', margin: 0, fontFamily: 'monospace', whiteSpace: 'pre-wrap' }}>
                {generatedCode}
              </pre>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#475569' }}>
                <Play size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                <p>Configure and generate to view your script.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutomationStudio;
