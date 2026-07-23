import React from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Cpu, ArrowLeft, TerminalSquare, CheckCircle2 } from 'lucide-react';
import './PublicPages.css';

const FeaturePage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const featureContent = {
    'automation-testing': {
      title: 'AI Automation Testing',
      subtitle: 'Generate Playwright and Cypress scripts in seconds using natural language.',
      benefits: [
        'No manual scripting required',
        'Auto-healing selectors on UI changes',
        'Direct integration with CI/CD pipelines',
        'Supports complex multi-step workflows'
      ]
    },
    'api-testing': {
      title: 'Intelligent API Testing',
      subtitle: 'Instantly generate full Postman collections and REST API assertions.',
      benefits: [
        'Auto-parse OpenAPI/Swagger specs',
        'Generate edge-case test payloads',
        'Automated schema validation',
        'Chained request testing'
      ]
    }
  };

  const content = featureContent[id] || featureContent['automation-testing'];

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

      <div className="feature-hero">
        <div className="feature-hero-content">
          <span style={{
            display: 'inline-block',
            padding: '0.5rem 1rem',
            backgroundColor: 'rgba(59, 130, 246, 0.2)',
            color: '#60a5fa',
            borderRadius: '2rem',
            fontWeight: 600,
            marginBottom: '1.5rem'
          }}>Platform Feature</span>
          <h1>{content.title}</h1>
          <p>{content.subtitle}</p>
          <button className="btn-primary" onClick={() => navigate('/login')}>Start Free Trial</button>
        </div>
        <div className="feature-hero-visual">
           <TerminalSquare size={80} color="white" opacity={0.8} />
        </div>
      </div>

      <div className="public-container">
        <h2 style={{fontSize: '2rem', marginBottom: '2rem', textAlign: 'center'}}>Key Benefits</h2>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: '800px', margin: '0 auto'}}>
          {content.benefits.map((benefit, idx) => (
            <div key={idx} style={{display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.5rem', background: 'white', borderRadius: '0.5rem', border: '1px solid #e2e8f0'}}>
              <CheckCircle2 size={24} color="#10b981" style={{flexShrink: 0}} />
              <span style={{fontWeight: 500, color: '#0f172a'}}>{benefit}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturePage;
