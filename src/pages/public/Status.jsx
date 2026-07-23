import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Cpu, ArrowLeft, CheckCircle2, Server, Database, Globe } from 'lucide-react';
import './PublicPages.css';

const Status = () => {
  const navigate = useNavigate();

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

      <div className="public-header" style={{paddingBottom: '2rem'}}>
        <h1>System Status</h1>
        <div style={{
          display: 'inline-flex', 
          alignItems: 'center', 
          gap: '0.75rem', 
          background: '#ecfdf5', 
          color: '#10b981', 
          padding: '1rem 2rem', 
          borderRadius: '3rem',
          marginTop: '2rem',
          fontSize: '1.25rem',
          fontWeight: 600
        }}>
          <CheckCircle2 size={28} />
          All Systems Operational
        </div>
      </div>

      <div className="public-container" style={{maxWidth: '800px'}}>
        <h3 style={{marginBottom: '1.5rem', color: '#0f172a'}}>Current Status</h3>
        
        <div className="status-card">
          <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
            <Globe size={24} color="#3b82f6" />
            <div>
              <h4 style={{margin: 0, fontSize: '1.1rem'}}>Web Dashboard</h4>
              <p style={{margin: '0.25rem 0 0 0', color: '#64748b', fontSize: '0.9rem'}}>app.mindflixqa.com</p>
            </div>
          </div>
          <div className="status-operational">Operational</div>
        </div>

        <div className="status-card">
          <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
            <Server size={24} color="#8b5cf6" />
            <div>
              <h4 style={{margin: 0, fontSize: '1.1rem'}}>AI Generation Engine</h4>
              <p style={{margin: '0.25rem 0 0 0', color: '#64748b', fontSize: '0.9rem'}}>LLM processing pipeline</p>
            </div>
          </div>
          <div className="status-operational">Operational</div>
        </div>

        <div className="status-card">
          <div style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
            <Database size={24} color="#f59e0b" />
            <div>
              <h4 style={{margin: 0, fontSize: '1.1rem'}}>Test Analytics API</h4>
              <p style={{margin: '0.25rem 0 0 0', color: '#64748b', fontSize: '0.9rem'}}>api.mindflixqa.com</p>
            </div>
          </div>
          <div className="status-operational">Operational</div>
        </div>

        <div style={{marginTop: '4rem'}}>
          <h3 style={{marginBottom: '1.5rem', color: '#0f172a'}}>Past Incidents</h3>
          <p style={{color: '#64748b'}}>No incidents reported in the last 30 days.</p>
        </div>
      </div>
    </div>
  );
};

export default Status;
