import { ShieldCheck, Target, Layers } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="glow-circle glow-1"></div>
        <div className="glow-circle glow-2"></div>
        
        <div className="container hero-container animate-fade-in">
          <h1 className="hero-title">
            Deliver Stable, Release-Ready Software with <span className="text-gradient">MindFlix-QA</span>
          </h1>
          <p className="hero-subtitle delay-100">
            A software QA company dedicated to helping teams deliver flawless products. We offer comprehensive manual, automated, and AI-powered testing services.
          </p>
          <div className="hero-cta delay-200">
            <a href="#services" className="btn-primary btn-large">Explore Services</a>
            <a href="#contact" className="btn-secondary btn-large">Contact Us</a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features container">
        <div className="section-header">
          <h2>Why Choose <span className="text-gradient">MindFlix-QA</span>?</h2>
          <p>We combine decades of domain expertise with modern testing methodologies to deliver unmatched quality assurance.</p>
        </div>
        
        <div className="features-grid">
          <div className="feature-card glass-panel delay-100">
            <div className="feature-icon">
              <ShieldCheck size={32} />
            </div>
            <h3>Comprehensive QA</h3>
            <p>From unit to end-to-end testing, we ensure every aspect of your application is secure, performant, and functionally perfect.</p>
          </div>
          
          <div className="feature-card glass-panel delay-200">
            <div className="feature-icon">
              <Target size={32} />
            </div>
            <h3>Manual & Automated</h3>
            <p>Our approach blends human intuition for exploratory edge cases with robust automation pipelines for lightning-fast regression testing.</p>
          </div>
          
          <div className="feature-card glass-panel delay-300">
            <div className="feature-icon">
              <Layers size={32} />
            </div>
            <h3>Full-Cycle Integration</h3>
            <p>We integrate seamlessly into your Agile workflow and CI/CD pipelines, catching bugs at the commit level before they ever reach production.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
