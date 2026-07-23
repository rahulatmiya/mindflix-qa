import { useState } from 'react';
import { Image as ImageIcon, Search } from 'lucide-react';

import { useAI } from '../../context/AIContext';
import { generateAIResponse } from '../../services/aiService';
import { extractTextFromFile, convertImageToBase64 } from '../../utils/fileExtractor';

const BugReporter = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [bugDetails, setBugDetails] = useState(null);
  const [file, setFile] = useState(null);
  const { activeModel } = useAI();

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      alert("Please upload a file first.");
      return;
    }
    setAnalyzing(true);
    setBugDetails(null);
    
    try {
      const isImage = file.type.startsWith('image/');
      let base64Image = null;
      let textContent = '';

      if (isImage) {
        base64Image = await convertImageToBase64(file);
      } else {
        textContent = await extractTextFromFile(file);
        textContent = textContent.substring(0, 15000); // safety limit
      }

      const aiPrompt = `Analyze this bug evidence ${isImage ? '(screenshot attached)' : `(document text: "${textContent}")`} and generate a complete Jira bug report.
Return ONLY valid JSON exactly matching this format:
{
  "title": "Short descriptive title",
  "severity": "High",
  "priority": "P1",
  "expected": "What should have happened based on standard UI/UX or the log",
  "actual": "What actually happened",
  "steps": ["Step 1...", "Step 2..."]
}`;

      const aiResults = await generateAIResponse(aiPrompt, activeModel, true, base64Image);
      
      if (aiResults && aiResults.title) {
        setBugDetails(aiResults);
      } else {
        throw new Error("Invalid AI response format.");
      }

    } catch (error) {
      console.error(error);
      alert("Error analyzing bug: " + error.message);
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>AI Bug Analyzer</h1>
        <p>Upload a screenshot, error log, or screen recording and let AI auto-fill your bug report for Jira.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem' }}>
        <div className="card" style={{ marginBottom: 0 }}>
          <h3>Upload Evidence</h3>
          <form onSubmit={handleUpload}>
            <div className="form-group" style={{ border: '2px dashed #cbd5e1', padding: '3rem 2rem', textAlign: 'center', borderRadius: '0.5rem', marginTop: '1rem' }}>
              <ImageIcon size={32} style={{ color: '#94a3b8', margin: '0 auto 1rem' }} />
              <p style={{ fontWeight: 500, color: file ? '#065f46' : '#334155' }}>
                {file ? file.name : "Drag & Drop screenshot or log file here"}
              </p>
              <input type="file" accept=".png,.jpg,.jpeg,.pdf,.txt,.docx" style={{ display: 'none' }} id="bug-upload" onChange={(e) => setFile(e.target.files[0])} />
              <label htmlFor="bug-upload" className="btn-primary" style={{ marginTop: '1rem', cursor: 'pointer', backgroundColor: file ? '#059669' : '#f97316' }}>
                {file ? 'Change File' : 'Browse Files'}
              </label>
            </div>
            <button type="submit" className="btn-primary" disabled={analyzing} style={{ width: '100%', justifyContent: 'center' }}>
              <Search size={18} />
              {analyzing ? 'Analyzing Evidence...' : 'Analyze Bug'}
            </button>
          </form>
        </div>

        <div className="card" style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ margin: 0 }}>Generated Bug Report</h3>
            {bugDetails && <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Sync to Jira</button>}
          </div>

          {bugDetails ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Title</label>
                <div style={{ fontWeight: 500 }}>{bugDetails.title}</div>
              </div>
              
              <div style={{ display: 'flex', gap: '2rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Severity</label>
                  <span style={{ padding: '0.25rem 0.75rem', backgroundColor: '#fee2e2', color: '#ef4444', borderRadius: '1rem', fontSize: '0.75rem', fontWeight: 600 }}>{bugDetails.severity}</span>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Priority</label>
                  <span style={{ padding: '0.25rem 0.75rem', backgroundColor: '#ffedd5', color: '#f97316', borderRadius: '1rem', fontSize: '0.75rem', fontWeight: 600 }}>{bugDetails.priority}</span>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Expected Result</label>
                <div style={{ color: '#10b981' }}>{bugDetails.expected}</div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Actual Result</label>
                <div style={{ color: '#ef4444' }}>{bugDetails.actual}</div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Steps to Reproduce</label>
                <ul style={{ paddingLeft: '1.5rem', margin: 0, color: '#334155' }}>
                  {bugDetails.steps.map((step, i) => <li key={i}>{step}</li>)}
                </ul>
              </div>
            </div>
          ) : (
            <div style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
              Upload evidence to generate a report.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BugReporter;
