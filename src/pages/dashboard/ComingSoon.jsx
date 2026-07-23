import { Cpu } from 'lucide-react';

const ComingSoon = ({ title }) => {
  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>{title}</h1>
        <p>This module is currently in development for Phase 2.</p>
      </div>
      
      <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '400px', textAlign: 'center' }}>
        <Cpu size={48} style={{ color: '#cbd5e1', marginBottom: '1.5rem' }} />
        <h2 style={{ fontSize: '1.5rem', color: '#475569', marginBottom: '0.5rem' }}>Coming Soon</h2>
        <p style={{ color: '#94a3b8', maxWidth: '400px' }}>
          We are currently training our AI models to power the {title} module. Check back in the next update!
        </p>
      </div>
    </div>
  );
};

export default ComingSoon;
