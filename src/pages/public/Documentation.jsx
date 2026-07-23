import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Cpu, ArrowLeft, Terminal, Book, Code, Play } from 'lucide-react';
import './PublicPages.css';

const Documentation = () => {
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

      <div className="public-header">
        <h1>Documentation</h1>
        <p>Everything you need to integrate, automate, and scale your AI testing pipeline.</p>
      </div>

      <div className="public-container docs-grid">
        <aside className="docs-sidebar">
          <h3>Getting Started</h3>
          <ul>
            <li><a href="#" className="active">Introduction</a></li>
            <li><a href="#">Quick Start Guide</a></li>
            <li><a href="#">Authentication</a></li>
          </ul>

          <h3>Core Concepts</h3>
          <ul>
            <li><a href="#">AI Test Generation</a></li>
            <li><a href="#">Understanding Selectors</a></li>
            <li><a href="#">Handling Flakiness</a></li>
          </ul>

          <h3>Integrations</h3>
          <ul>
            <li><a href="#">GitHub Actions</a></li>
            <li><a href="#">GitLab CI</a></li>
            <li><a href="#">Jira Sync</a></li>
          </ul>
        </aside>

        <main className="docs-content">
          <h2>Introduction to Mindflix QA</h2>
          <p>
            Welcome to the Mindflix QA documentation. Our platform uses advanced Large Language Models (LLMs) to automatically understand your web application's DOM, generate robust test scripts (Cypress, Playwright, Selenium), and maintain them over time as your UI evolves.
          </p>
          
          <div className="docs-code-block">
            <div style={{color: '#94a3b8', marginBottom: '0.5rem'}}># Install the Mindflix CLI</div>
            <div>npm install -g @mindflix/cli</div>
            <br/>
            <div style={{color: '#94a3b8', marginBottom: '0.5rem'}}># Authenticate with your project token</div>
            <div>mindflix login --token YOUR_API_TOKEN</div>
          </div>

          <h3>Why AI-Powered QA?</h3>
          <p>
            Traditional test automation requires manual script writing, constant maintenance, and high engineering overhead. Mindflix QA shifts the paradigm by allowing you to define tests in plain English while the AI handles the complex framework-specific implementation.
          </p>

          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem'}}>
            <div style={{background: 'white', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid #e2e8f0'}}>
              <Terminal size={24} color="#3b82f6" style={{marginBottom: '1rem'}} />
              <h4 style={{marginBottom: '0.5rem'}}>CLI Reference</h4>
              <p style={{color: '#64748b', fontSize: '0.9rem'}}>Learn how to trigger test runs directly from your terminal or CI environment.</p>
            </div>
            <div style={{background: 'white', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid #e2e8f0'}}>
              <Code size={24} color="#10b981" style={{marginBottom: '1rem'}} />
              <h4 style={{marginBottom: '0.5rem'}}>API Endpoints</h4>
              <p style={{color: '#64748b', fontSize: '0.9rem'}}>Integrate Mindflix data directly into your internal dashboards using our REST API.</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Documentation;
