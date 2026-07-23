import { Lock, Zap } from 'lucide-react';

const PremiumOverlay = ({ featureName, onClose }) => {
  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.7)',
      backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 9999
    }}>
      <div className="card" style={{ maxWidth: '500px', width: '100%', padding: '3rem 2rem', textAlign: 'center', position: 'relative' }}>
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#64748b' }}
        >
          &times;
        </button>
        
        <div style={{ width: '80px', height: '80px', backgroundColor: '#fff7ed', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
          <Lock size={40} color="#f97316" />
        </div>
        
        <h2 style={{ fontSize: '1.5rem', color: '#0f172a', marginBottom: '1rem' }}>Premium Feature Locked</h2>
        <p style={{ color: '#64748b', marginBottom: '2rem', lineHeight: 1.6 }}>
          The <strong>{featureName}</strong> module is not included in your current subscription plan. Upgrade to the Pro or Enterprise tier to unlock this powerful AI capability.
        </p>
        
        <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '1.1rem', padding: '1rem' }}>
          <Zap size={20} /> Upgrade Plan Now
        </button>
      </div>
    </div>
  );
};

export default PremiumOverlay;
