import { useState } from 'react';
import { Upload, FileText, CheckSquare, Layers, ShieldAlert, Code2, Terminal, Database } from 'lucide-react';
import { useAI } from '../../context/AIContext';
import { generateAIResponse } from '../../services/aiService';
import { extractTextFromFile } from '../../utils/fileExtractor';
import beautify from 'js-beautify';

const RequirementAnalyzer = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [activeTab, setActiveTab] = useState('testcases');
  const [file, setFile] = useState(null);
  const { activeModel } = useAI();

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    setAnalyzing(true);

    try {
      const textContent = await extractTextFromFile(file);
      
      const safeText = textContent.substring(0, 20000); // Limit to ~20k chars to avoid token limits for MVP
      
      const aiPrompt = `Analyze the following requirement document and generate a comprehensive QA testing package.
Return the response ONLY as a valid JSON object containing exactly these keys:
- "testCases": an array of objects, each with "id" (string), "module" (string), "title" (string), and "priority" (string: High/Medium/Low).
- "edgeCases": an array of strings representing edge cases.
- "scenarios": an array of strings representing high-level test scenarios.
- "apiTests": an array of objects, each with "endpoint" (string), "method" (string), and "description" (string).
- "automation": a string containing a Cypress test script (.spec.js) demonstrating an automated test for the main flow.
- "rtm": an array of objects mapping "requirement" (string) to "testCaseId" (string).

Requirement Document Content:
"${safeText}"

Do not include any other text, markdown formatting, or explanations outside the JSON object.`;

      try {
        const aiResults = await generateAIResponse(aiPrompt, activeModel, true);
        
        let parsedResults = aiResults;
        if (aiResults && typeof aiResults === 'object' && !Array.isArray(aiResults) && aiResults.testCases) {
           parsedResults = aiResults;
        } else if (aiResults && typeof aiResults === 'object' && !Array.isArray(aiResults)) {
           const dataKey = Object.keys(aiResults).find(k => aiResults[k] && typeof aiResults[k] === 'object' && aiResults[k].testCases);
           if (dataKey) parsedResults = aiResults[dataKey];
        }
        
        if (parsedResults && parsedResults.testCases) {
          setResults(parsedResults);
          setActiveTab('testcases');
        } else {
          setResults(null);
          alert("AI returned invalid data structure. Please try again.");
        }
      } catch (error) {
        console.error("AI Error:", error);
        alert("Failed to generate testing package.");
      } finally {
        setAnalyzing(false);
      }
      
    } catch (error) {
      console.error("Extraction Error:", error);
      alert("Error parsing document: " + error.message);
      setAnalyzing(false);
    }
  };

  const tabs = [
    { id: 'testcases', label: 'Test Cases', icon: <CheckSquare size={16} /> },
    { id: 'scenarios', label: 'Scenarios', icon: <Layers size={16} /> },
    { id: 'edgecases', label: 'Edge Cases', icon: <ShieldAlert size={16} /> },
    { id: 'api', label: 'API Tests', icon: <Database size={16} /> },
    { id: 'automation', label: 'Automation', icon: <Code2 size={16} /> },
    { id: 'rtm', label: 'RTM', icon: <Terminal size={16} /> },
  ];

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Requirement → Full Testing Package</h1>
        <p>Upload your BRD, PRD, or User Stories. AI will generate your entire QA suite automatically.</p>
      </div>

      {!results ? (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto', padding: '3rem 2rem', textAlign: 'center' }}>
          <h3>Upload Requirement Document</h3>
          <p style={{ color: '#64748b', marginBottom: '2rem' }}>Accepts .pdf, .docx, .txt (up to 20,000 characters processed)</p>
          <form onSubmit={handleUpload}>
            <div className="form-group" style={{ border: file ? '2px solid #10b981' : '2px dashed #cbd5e1', padding: '3rem 2rem', borderRadius: '0.5rem', backgroundColor: file ? '#ecfdf5' : '#f8fafc', transition: 'all 0.3s' }}>
              <Upload size={48} style={{ color: file ? '#10b981' : '#94a3b8', margin: '0 auto 1rem' }} />
              <p style={{ fontWeight: 500, color: file ? '#065f46' : '#334155' }}>
                {file ? file.name : "Drag & Drop file here"}
              </p>
              <input type="file" accept=".pdf,.docx,.txt,.md" style={{ display: 'none' }} id="file-upload" onChange={(e) => setFile(e.target.files[0])} />
              <label htmlFor="file-upload" className="btn-primary" style={{ marginTop: '1rem', cursor: 'pointer', backgroundColor: file ? '#059669' : '#f97316' }}>
                {file ? 'Change File' : 'Browse Files'}
              </label>
            </div>
            <button type="submit" className="btn-primary" disabled={analyzing || !file} style={{ width: '100%', justifyContent: 'center', marginTop: '1rem', padding: '1rem', fontSize: '1.1rem', opacity: (!file) ? 0.5 : 1 }}>
              {analyzing ? 'AI Generating Full Package...' : 'Generate Testing Package'}
            </button>
          </form>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', height: 'calc(100vh - 200px)' }}>
          <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem', overflowX: 'auto' }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem',
                  padding: '0.75rem 1.5rem', border: 'none', background: 'none',
                  borderBottom: activeTab === tab.id ? '2px solid #f97316' : '2px solid transparent',
                  color: activeTab === tab.id ? '#f97316' : '#64748b',
                  fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s'
                }}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          <div className="card" style={{ flex: 1, overflowY: 'auto', marginBottom: 0 }}>
            {activeTab === 'testcases' && results.testCases && (
              <div>
                <h3 style={{ marginBottom: '1rem' }}>Generated Test Cases ({results.testCases.length})</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
                      <th style={{ padding: '1rem', color: '#64748b' }}>ID</th>
                      <th style={{ padding: '1rem', color: '#64748b' }}>Module</th>
                      <th style={{ padding: '1rem', color: '#64748b' }}>Title</th>
                      <th style={{ padding: '1rem', color: '#64748b' }}>Priority</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.testCases.map((tc, index) => (
                      <tr key={index} style={{ borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '1rem', fontWeight: '500' }}>{tc.id}</td>
                        <td style={{ padding: '1rem' }}>{tc.module}</td>
                        <td style={{ padding: '1rem' }}>{tc.title}</td>
                        <td style={{ padding: '1rem' }}>
                          <span style={{ 
                            color: tc.priority === 'High' ? '#ef4444' : tc.priority === 'Medium' ? '#f97316' : '#10b981', 
                            fontWeight: 600 
                          }}>
                            {tc.priority}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            
            {activeTab === 'edgecases' && results.edgeCases && (
              <div>
                <h3 style={{ marginBottom: '1rem', color: '#ef4444' }}>Identified Edge Cases ({results.edgeCases.length})</h3>
                <ul style={{ paddingLeft: '1.5rem', lineHeight: 1.8 }}>
                  {results.edgeCases.map((ec, i) => <li key={i}>{ec}</li>)}
                </ul>
              </div>
            )}

            {activeTab === 'automation' && results.automation && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h3 style={{ margin: 0 }}>Cypress Test Scripts</h3>
                  <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Download .spec.js</button>
                </div>
                <pre style={{ backgroundColor: '#0f172a', color: '#e2e8f0', padding: '1.5rem', borderRadius: '0.5rem', overflowX: 'auto', fontSize: '0.875rem', whiteSpace: 'pre-wrap', wordBreak: 'break-word', minHeight: '300px' }}>
{beautify(results.automation, { indent_size: 2, space_in_empty_paren: true })}
                </pre>
              </div>
            )}

            {activeTab === 'scenarios' && results.scenarios && (
              <div>
                <h3 style={{ marginBottom: '1rem' }}>High-Level Scenarios ({results.scenarios.length})</h3>
                <ul style={{ paddingLeft: '1.5rem', lineHeight: 1.8 }}>
                  {results.scenarios.map((sc, i) => <li key={i}>{sc}</li>)}
                </ul>
              </div>
            )}
            
            {activeTab === 'api' && results.apiTests && (
              <div>
                <h3 style={{ marginBottom: '1rem' }}>API Tests ({results.apiTests.length})</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
                      <th style={{ padding: '1rem', color: '#64748b' }}>Method</th>
                      <th style={{ padding: '1rem', color: '#64748b' }}>Endpoint</th>
                      <th style={{ padding: '1rem', color: '#64748b' }}>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.apiTests.map((api, index) => (
                      <tr key={index} style={{ borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '1rem', fontWeight: 'bold', color: api.method === 'GET' ? '#10b981' : api.method === 'POST' ? '#3b82f6' : api.method === 'PUT' ? '#f59e0b' : '#ef4444' }}>{api.method}</td>
                        <td style={{ padding: '1rem', fontFamily: 'monospace' }}>{api.endpoint}</td>
                        <td style={{ padding: '1rem' }}>{api.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            
            {activeTab === 'rtm' && results.rtm && (
              <div>
                <h3 style={{ marginBottom: '1rem' }}>Requirements Traceability Matrix</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
                      <th style={{ padding: '1rem', color: '#64748b' }}>Requirement</th>
                      <th style={{ padding: '1rem', color: '#64748b' }}>Test Case ID</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.rtm.map((rtm, index) => (
                      <tr key={index} style={{ borderBottom: '1px solid #e2e8f0' }}>
                        <td style={{ padding: '1rem' }}>{rtm.requirement}</td>
                        <td style={{ padding: '1rem', fontWeight: '500' }}>{rtm.testCaseId}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <button 
              className="btn-primary" 
              style={{ marginTop: '2rem', backgroundColor: '#64748b' }}
              onClick={() => { setResults(null); setFile(null); }}
            >
              Start Over
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RequirementAnalyzer;
