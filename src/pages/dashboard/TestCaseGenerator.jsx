import { useState } from 'react';
import { Sparkles, Download, CheckCircle2, Circle, AlertCircle } from 'lucide-react';
import { useAI } from '../../context/AIContext';
import { generateAIResponse } from '../../services/aiService';

const TestCaseGenerator = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [testCases, setTestCases] = useState([]);
  const [prompt, setPrompt] = useState('');
  const { activeModel } = useAI();

  const generateTests = async (e) => {
    e.preventDefault();
    if (!prompt) return;
    setAnalyzing(true);
    
    const aiPrompt = `Generate 5 distinct software test cases for the following requirement: "${prompt}".
Return the response ONLY as a valid JSON object containing a "testCases" array. Each object in the array must have exactly these 4 keys:
"id": (string, e.g. "TC001"),
"type": (string, e.g. "Functional", "Negative", "Boundary", "Security"),
"title": (string, a clear description of the test scenario),
"status": (string, always "Draft")
Do not include any other text, markdown formatting, or explanations.`;

    try {
      const aiResults = await generateAIResponse(aiPrompt, activeModel, true);
      
      let resultsArray = aiResults;
      if (aiResults && typeof aiResults === 'object' && !Array.isArray(aiResults)) {
        const arrayVal = Object.values(aiResults).find(val => Array.isArray(val));
        if (arrayVal) resultsArray = arrayVal;
      }

      if (Array.isArray(resultsArray)) {
        setTestCases(resultsArray);
      } else {
        // Fallback if AI didn't return an array
        setTestCases([{ id: 'ERR', type: 'Error', title: 'AI did not return a valid array. Try again.', status: 'Failed' }]);
      }
    } catch (error) {
      console.error(error);
      setTestCases([{ id: 'ERR', type: 'Error', title: 'API connection failed. Please check your .env.local file.', status: 'Failed' }]);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Test Case Generator</h1>
        <p>Generate functional, negative, and edge-case tests instantly from a requirement snippet.</p>
      </div>

      <div className="card">
        <form onSubmit={generateTests}>
          <div className="form-group">
            <label htmlFor="requirement">Input Requirement / User Story</label>
            <textarea 
              id="requirement" 
              className="form-control" 
              rows="4" 
              placeholder="e.g. User should be able to login using email and password."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            ></textarea>
          </div>
          <button type="submit" className="btn-primary" disabled={analyzing}>
            <Sparkles size={18} />
            {analyzing ? 'Generating Test Cases...' : 'Generate Test Cases'}
          </button>
        </form>
      </div>

      {testCases.length > 0 && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ margin: 0 }}>Generated Test Cases ({testCases.length})</h3>
            <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Export to Jira</button>
          </div>
          
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
                <th style={{ padding: '1rem 0.5rem', color: '#64748b' }}>ID</th>
                <th style={{ padding: '1rem 0.5rem', color: '#64748b' }}>Type</th>
                <th style={{ padding: '1rem 0.5rem', color: '#64748b' }}>Test Case Title</th>
                <th style={{ padding: '1rem 0.5rem', color: '#64748b' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {testCases.map((tc, index) => (
                <tr key={index} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '1rem 0.5rem', fontWeight: '500' }}>{tc.id}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>
                    <span style={{ 
                      padding: '0.25rem 0.75rem', 
                      borderRadius: '1rem', 
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      backgroundColor: tc.type === 'Negative' ? '#fee2e2' : '#e0f2fe',
                      color: tc.type === 'Negative' ? '#ef4444' : '#0ea5e9'
                    }}>
                      {tc.type}
                    </span>
                  </td>
                  <td style={{ padding: '1rem 0.5rem' }}>{tc.title}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>{tc.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TestCaseGenerator;
