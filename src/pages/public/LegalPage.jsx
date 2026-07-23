import React from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Cpu, ArrowLeft, Shield, FileText, Cookie } from 'lucide-react';
import './PublicPages.css';

const LegalPage = () => {
  const navigate = useNavigate();
  const { documentType } = useParams();

  const getDocumentContent = () => {
    switch (documentType) {
      case 'privacy':
        return {
          title: 'Privacy Policy',
          icon: <Shield size={48} color="#3b82f6" />,
          lastUpdated: 'July 10, 2026',
          content: (
            <>
              <h2>1. Information We Collect</h2>
              <p>We collect information you provide directly to us, such as when you create or modify your account, request on-demand services, contact customer support, or otherwise communicate with us. This information may include: name, email, phone number, postal address, profile picture, payment method, and other information you choose to provide.</p>
              
              <h2>2. How We Use Information</h2>
              <p>We may use the information we collect about you to Provide, maintain, and improve our Services, including, for example, to facilitate payments, send receipts, provide products and services you request (and send related information), develop new features, provide customer support to Users, develop safety features, authenticate users, and send product updates and administrative messages.</p>
              
              <h2>3. Sharing of Information</h2>
              <p>We may share the information we collect about you as described in this Statement or as described at the time of collection or sharing, including as follows: With third party Service Providers; In response to a request for information by a competent authority if we believe disclosure is in accordance with, or is otherwise required by, any applicable law, regulation, or legal process.</p>
            </>
          )
        };
      case 'terms':
        return {
          title: 'Terms of Service',
          icon: <FileText size={48} color="#10b981" />,
          lastUpdated: 'June 15, 2026',
          content: (
            <>
              <h2>1. Acceptance of Terms</h2>
              <p>By accessing and using Mindflix QA, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.</p>
              
              <h2>2. Description of Service</h2>
              <p>Mindflix QA provides users with access to a rich collection of resources, including AI-powered test generation tools, analytics, and personalized content (the "Service"). You also understand and agree that the Service may include advertisements and that these advertisements are necessary for Mindflix QA to provide the Service.</p>
              
              <h2>3. User Conduct</h2>
              <p>You agree to use the Service only for lawful purposes. You agree not to take any action that might compromise the security of the Service, render the Service inaccessible to others or otherwise cause damage to the Service or the Content.</p>
            </>
          )
        };
      case 'cookies':
        return {
          title: 'Cookie Policy',
          icon: <Cookie size={48} color="#f59e0b" />,
          lastUpdated: 'January 5, 2026',
          content: (
            <>
              <h2>1. What Are Cookies</h2>
              <p>Cookies are small pieces of text sent by your web browser by a website you visit. A cookie file is stored in your web browser and allows the Service or a third-party to recognize you and make your next visit easier and the Service more useful to you.</p>
              
              <h2>2. How Mindflix QA Uses Cookies</h2>
              <p>When you use and access the Service, we may place a number of cookies files in your web browser. We use cookies for the following purposes: to enable certain functions of the Service, to provide analytics, to store your preferences, and to enable advertisements delivery, including behavioral advertising.</p>
              
              <h2>3. Third-party Cookies</h2>
              <p>In addition to our own cookies, we may also use various third-parties cookies to report usage statistics of the Service, deliver advertisements on and through the Service, and so on.</p>
            </>
          )
        };
      default:
        return {
          title: 'Legal Document Not Found',
          icon: <FileText size={48} color="#64748b" />,
          lastUpdated: '',
          content: <p>The requested legal document could not be found.</p>
        };
    }
  };

  const doc = getDocumentContent();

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

      <div className="public-header" style={{ paddingBottom: '3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          {doc.icon}
        </div>
        <h1>{doc.title}</h1>
        {doc.lastUpdated && <p>Last Updated: {doc.lastUpdated}</p>}
      </div>

      <div className="public-container docs-content" style={{ maxWidth: '800px', background: 'white', padding: '4rem', borderRadius: '1rem', marginTop: '-2rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
        {doc.content}
      </div>
    </div>
  );
};

export default LegalPage;
