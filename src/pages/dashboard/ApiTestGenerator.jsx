import { useState } from 'react';
import { Code, Play } from 'lucide-react';

const ApiTestGenerator = () => {
  const [jsonInput, setJsonInput] = useState('');
  const [generating, setGenerating] = useState(false);
  const [output, setOutput] = useState(null);

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!jsonInput) return;
    setGenerating(true);
    
    setTimeout(() => {
      setOutput(`pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response time is less than 500ms", function () {
    pm.expect(pm.response.responseTime).to.be.below(500);
});

pm.test("Token is present in response", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.token).to.not.be.undefined;
});`);
      setGenerating(false);
    }, 1500);
  };

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>API Test Generator</h1>
        <p>Paste your Swagger JSON or endpoint details to generate Postman collections and REST Assured scripts.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div className="card" style={{ marginBottom: 0 }}>
          <form onSubmit={handleGenerate}>
            <div className="form-group">
              <label htmlFor="jsonInput">Swagger Spec / JSON</label>
              <textarea 
                id="jsonInput" 
                className="form-control" 
                rows="15" 
                style={{ fontFamily: 'monospace', fontSize: '0.8rem', backgroundColor: '#f8fafc' }}
                placeholder='{
  "openapi": "3.0.0",
  "info": {
    "title": "Sample API"
  }
}'
                value={jsonInput}
                onChange={(e) => setJsonInput(e.target.value)}
              ></textarea>
            </div>
            <button type="submit" className="btn-primary" disabled={generating}>
              <Code size={18} />
              {generating ? 'Analyzing Contract...' : 'Generate Tests'}
            </button>
          </form>
        </div>

        <div className="card" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ margin: 0 }}>Generated Postman Script</h3>
            {output && (
              <button className="btn-primary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', backgroundColor: '#10b981' }}>
                <Play size={14} /> Run in Cloud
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
                Awaiting input...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiTestGenerator;
