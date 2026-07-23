import { useState, useEffect } from 'react';
import { ShieldAlert, CheckCircle2, XCircle, AlertTriangle, Settings } from 'lucide-react';

const ReleaseReadiness = () => {
  const [metrics, setMetrics] = useState({
    totalTests: 1248,
    failedTests: 38,
    criticalBugs: 0,
    highBugs: 2,
    coverage: 92
  });

  const [score, setScore] = useState(0);
  const [recommendation, setRecommendation] = useState('');
  const [riskLevel, setRiskLevel] = useState('');

  useEffect(() => {
    calculateScore();
  }, [metrics]);

  const calculateScore = () => {
    let currentScore = 100;
    let risk = 'Low';
    let rec = 'GO FOR RELEASE';

    // 1. Pass Rate penalty (max 30 points)
    const passRate = ((metrics.totalTests - metrics.failedTests) / metrics.totalTests) * 100;
    if (passRate < 98) {
      currentScore -= (98 - passRate) * 2; // Subtract 2 points for every percentage point below 98%
    }

    // 2. Defect penalty
    if (metrics.criticalBugs > 0) {
      currentScore -= metrics.criticalBugs * 25; // Critical bugs destroy the score
      risk = 'Critical';
      rec = 'NO GO - CRITICAL DEFECTS OPEN';
    }
    
    currentScore -= metrics.highBugs * 5;

    // 3. Coverage penalty
    if (metrics.coverage < 85) {
      currentScore -= (85 - metrics.coverage); // 1 point off for every % below 85
    }

    // Floor score at 0
    currentScore = Math.max(0, Math.round(currentScore));

    // Determine final status
    if (currentScore < 80 || metrics.criticalBugs > 0) {
      rec = 'NO GO - HIGH RISK';
      if (risk !== 'Critical') risk = 'High';
    } else if (currentScore < 90) {
      if (risk !== 'Critical' && risk !== 'High') risk = 'Medium';
      if (rec === 'GO FOR RELEASE') rec = 'PROCEED WITH CAUTION';
    }

    setScore(currentScore);
    setRiskLevel(risk);
    setRecommendation(rec);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setMetrics({
      ...metrics,
      [name]: Math.max(0, parseInt(value) || 0)
    });
  };

  const getScoreColor = () => {
    if (score >= 90) return '#10b981'; // Green
    if (score >= 80) return '#f59e0b'; // Orange
    return '#ef4444'; // Red
  };

  const handleExport = () => {
    const reportData = {
      generatedAt: new Date().toISOString(),
      project: "Mindflix QA",
      readinessScore: score,
      riskLevel: riskLevel,
      recommendation: recommendation,
      metrics: metrics
    };
    
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(reportData, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href",     dataStr);
    downloadAnchorNode.setAttribute("download", "mindflix_release_report.json");
    document.body.appendChild(downloadAnchorNode); // required for firefox
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="dashboard-page">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1>Release Readiness Score</h1>
          <p>AI-driven analysis of open defects, test coverage, and execution metrics to determine release safety.</p>
        </div>
        <button onClick={handleExport} className="btn-primary" style={{ backgroundColor: '#10b981' }}>Export Live Report</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2.5fr', gap: '2rem', marginBottom: '2rem' }}>
        
        {/* Simulator Controls */}
        <div className="card" style={{ marginBottom: 0, padding: '1.5rem', backgroundColor: '#f8fafc' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: '#0f172a' }}>
            <Settings size={20} />
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Data Simulator</h3>
          </div>
          
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label style={{ fontSize: '0.8rem' }}>Total Tests Executed</label>
            <input type="number" name="totalTests" value={metrics.totalTests} onChange={handleInputChange} className="form-control" style={{ padding: '0.5rem' }} />
          </div>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label style={{ fontSize: '0.8rem' }}>Failed Tests</label>
            <input type="number" name="failedTests" value={metrics.failedTests} onChange={handleInputChange} className="form-control" style={{ padding: '0.5rem' }} />
          </div>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label style={{ fontSize: '0.8rem' }}>Critical Bugs (P0)</label>
            <input type="number" name="criticalBugs" value={metrics.criticalBugs} onChange={handleInputChange} className="form-control" style={{ padding: '0.5rem', borderLeft: '4px solid #ef4444' }} />
          </div>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label style={{ fontSize: '0.8rem' }}>High Bugs (P1)</label>
            <input type="number" name="highBugs" value={metrics.highBugs} onChange={handleInputChange} className="form-control" style={{ padding: '0.5rem', borderLeft: '4px solid #f97316' }} />
          </div>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label style={{ fontSize: '0.8rem' }}>Test Coverage %</label>
            <input type="number" name="coverage" value={metrics.coverage} max="100" onChange={handleInputChange} className="form-control" style={{ padding: '0.5rem' }} />
          </div>
          <p style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '1rem', fontStyle: 'italic' }}>
            *Change values to see the AI recalculate the release recommendation in real-time.
          </p>
        </div>

        {/* Dynamic Dashboard */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '2.5rem', marginBottom: 0 }}>
            <div>
              <h2 style={{ color: '#64748b', fontSize: '1rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Readiness Score</h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: getScoreColor(), fontWeight: 700, fontSize: '1.5rem', marginTop: '1rem' }}>
                {score >= 90 ? <CheckCircle2 size={32} /> : score >= 80 ? <AlertTriangle size={32} /> : <XCircle size={32} />} 
                {recommendation}
              </div>
            </div>
            <div style={{ position: 'relative', width: '150px', height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', border: `12px solid ${getScoreColor()}` }}>
              <span style={{ fontSize: '3.5rem', fontWeight: 800, color: '#0f172a' }}>{score}<span style={{ fontSize: '1.5rem' }}>%</span></span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.5rem' }}>
            <div className="card" style={{ marginBottom: 0, padding: '1.5rem' }}>
              <p style={{ color: '#64748b', fontWeight: 600, margin: 0, fontSize: '0.875rem' }}>Test Pass Rate</p>
              <h3 style={{ fontSize: '2rem', margin: '0.5rem 0', color: '#0f172a' }}>{((metrics.totalTests - metrics.failedTests) / metrics.totalTests * 100).toFixed(1)}%</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginTop: '1rem' }}>
                <span style={{ color: '#10b981', fontWeight: 600 }}>{metrics.totalTests - metrics.failedTests} Passed</span>
                <span style={{ color: '#ef4444', fontWeight: 600 }}>{metrics.failedTests} Failed</span>
              </div>
            </div>

            <div className="card" style={{ marginBottom: 0, padding: '1.5rem' }}>
              <p style={{ color: '#64748b', fontWeight: 600, margin: 0, fontSize: '0.875rem' }}>Open Defects</p>
              <h3 style={{ fontSize: '2rem', margin: '0.5rem 0', color: '#0f172a' }}>{metrics.criticalBugs + metrics.highBugs}</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginTop: '1rem' }}>
                <span style={{ color: metrics.criticalBugs > 0 ? '#ef4444' : '#64748b', fontWeight: 600 }}>{metrics.criticalBugs} Critical</span>
                <span style={{ color: metrics.highBugs > 0 ? '#f97316' : '#64748b', fontWeight: 600 }}>{metrics.highBugs} High</span>
              </div>
            </div>

            <div className="card" style={{ marginBottom: 0, padding: '1.5rem' }}>
              <p style={{ color: '#64748b', fontWeight: 600, margin: 0, fontSize: '0.875rem' }}>Test Coverage</p>
              <h3 style={{ fontSize: '2rem', margin: '0.5rem 0', color: '#0f172a' }}>{metrics.coverage}%</h3>
              <div style={{ width: '100%', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px', marginTop: '1rem', overflow: 'hidden' }}>
                <div style={{ width: `${metrics.coverage}%`, height: '100%', backgroundColor: '#a855f7' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReleaseReadiness;
