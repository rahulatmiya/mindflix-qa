import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Cpu, ArrowLeft, Mail, MessageSquare } from 'lucide-react';
import './PublicPages.css';

const Support = () => {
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
        <h1>Support Center</h1>
        <p>We're here to help you build better tests, faster.</p>
      </div>

      <div className="public-container">
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem'}}>
          <div>
            <h2 style={{fontSize: '2rem', marginBottom: '1.5rem', color: '#0f172a'}}>Frequently Asked Questions</h2>
            
            <div style={{marginBottom: '2rem'}}>
              <h4 style={{fontSize: '1.1rem', color: '#0f172a', marginBottom: '0.5rem'}}>How does the AI generate scripts?</h4>
              <p style={{color: '#475569', lineHeight: 1.6}}>Our engine parses your application's DOM and matches it against your natural language requirements to output syntactically perfect Cypress or Playwright code.</p>
            </div>

            <div style={{marginBottom: '2rem'}}>
              <h4 style={{fontSize: '1.1rem', color: '#0f172a', marginBottom: '0.5rem'}}>Is my source code secure?</h4>
              <p style={{color: '#475569', lineHeight: 1.6}}>Yes, Mindflix QA is SOC2 Type II compliant. We do not use your proprietary testing data or application code to train our public models.</p>
            </div>

            <div style={{marginBottom: '2rem'}}>
              <h4 style={{fontSize: '1.1rem', color: '#0f172a', marginBottom: '0.5rem'}}>Can I integrate with Jira?</h4>
              <p style={{color: '#475569', lineHeight: 1.6}}>Absolutely. You can sync Jira requirements directly into our Requirement Analyzer to auto-generate full test suites from user stories.</p>
            </div>
            
            <div style={{marginTop: '3rem', padding: '1.5rem', background: '#eff6ff', borderRadius: '0.5rem', display: 'flex', gap: '1rem'}}>
               <MessageSquare size={24} color="#3b82f6" style={{flexShrink: 0}} />
               <div>
                 <h4 style={{margin: '0 0 0.5rem 0', color: '#1e3a8a'}}>Community Discord</h4>
                 <p style={{margin: 0, color: '#3b82f6', fontSize: '0.9rem'}}>Join 500+ engineers discussing AI-QA strategies.</p>
               </div>
            </div>
          </div>

          <div>
            <form className="support-form" onSubmit={(e) => e.preventDefault()}>
              <h3 style={{marginBottom: '1.5rem', color: '#0f172a'}}>Contact Us</h3>
              
              <div style={{marginBottom: '1rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 500}}>Email Address</label>
                <input type="email" placeholder="you@company.com" style={{width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1'}} />
              </div>

              <div style={{marginBottom: '1rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 500}}>Topic</label>
                <select style={{width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', background: 'white'}}>
                  <option>Technical Support</option>
                  <option>Billing Inquiry</option>
                  <option>Feature Request</option>
                </select>
              </div>

              <div style={{marginBottom: '1.5rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 500}}>Message</label>
                <textarea rows="5" placeholder="How can we help?" style={{width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', resize: 'vertical'}}></textarea>
              </div>

              <button className="btn-primary" style={{width: '100%'}}>Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
