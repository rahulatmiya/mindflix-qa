import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Cpu, ArrowLeft, Star, Rocket, Wrench, Bug } from 'lucide-react';
import './PublicPages.css';

const ReleaseNotes = () => {
  const navigate = useNavigate();

  const releases = [
    {
      version: 'v2.4.0',
      date: 'July 15, 2026',
      title: 'AI Bug Intelligence & Self-Healing Tests',
      type: 'major',
      icon: <Rocket size={20} color="#3b82f6" />,
      content: 'We are thrilled to announce our biggest update yet. The Mindflix QA AI can now automatically detect when a UI change causes a test failure and proactively suggest the updated selector or script modification to heal the test.'
    },
    {
      version: 'v2.3.5',
      date: 'June 28, 2026',
      title: 'Playwright Codegen Enhancements',
      type: 'minor',
      icon: <Star size={20} color="#10b981" />,
      content: 'Improved the underlying LLM prompts to generate more robust Playwright assertions. Tests now wait for network idle states automatically before asserting visibility.'
    },
    {
      version: 'v2.3.1',
      date: 'June 10, 2026',
      title: 'Dashboard Performance & Bug Fixes',
      type: 'patch',
      icon: <Bug size={20} color="#ef4444" />,
      content: 'Fixed an issue where the Requirement Analyzer would hang on extremely large Jira ticket descriptions. Improved overall dashboard loading speed by 40%.'
    }
  ];

  return (
    <div className="public-page">
      <nav className="public-navbar">
        <Link to="/" className="public-nav-brand">
          <Cpu size={24} color="#f97316" />
          <h2>Mindflix <span className="text-gradient">QA</span></h2>
        </Link>
        <button className="btn-outline" onClick={() => navigate('/')}>
          <ArrowLeft size={18} style={{marginRight: '0.5rem'}}/> Back to Home
        </button>
      </nav>

      <div className="public-header">
        <h1>Release Notes</h1>
        <p>Stay up to date with the latest features, improvements, and bug fixes.</p>
      </div>

      <div className="public-container" style={{maxWidth: '800px'}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: '3rem'}}>
          {releases.map((release, idx) => (
            <div key={idx} style={{background: 'white', padding: '2rem', borderRadius: '1rem', border: '1px solid #e2e8f0', position: 'relative'}}>
              <div style={{position: 'absolute', top: '-15px', left: '2rem', background: 'white', padding: '0.5rem', borderRadius: '50%', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                {release.icon}
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', marginTop: '0.5rem'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                  <h2 style={{margin: 0, fontSize: '1.5rem', color: '#0f172a'}}>{release.version}</h2>
                  <span style={{
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '2rem', 
                    fontSize: '0.75rem', 
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    backgroundColor: release.type === 'major' ? '#eff6ff' : release.type === 'minor' ? '#ecfdf5' : '#fef2f2',
                    color: release.type === 'major' ? '#3b82f6' : release.type === 'minor' ? '#10b981' : '#ef4444'
                  }}>
                    {release.type}
                  </span>
                </div>
                <span style={{color: '#64748b', fontSize: '0.9rem'}}>{release.date}</span>
              </div>
              <h3 style={{fontSize: '1.25rem', marginBottom: '1rem', color: '#1e293b'}}>{release.title}</h3>
              <p style={{color: '#475569', lineHeight: 1.7}}>{release.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReleaseNotes;
