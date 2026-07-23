import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ContactModal from '../components/ContactModal';
import { 
  Cpu, ArrowRight, ShieldCheck, Zap, Code2, 
  Smartphone, Server, Target, Award, Users, CheckCircle2,
  Calendar, Clock, Sparkles, GitBranch, PlayCircle, BarChart, Rocket,
  ChevronLeft, ChevronRight, ChevronDown, FileText, ListChecks, Bug, Activity,
  Send
} from 'lucide-react';
import { getBlogPosts } from '../services/dbService';
import './LandingPage.css';

const TESTIMONIALS = [
  {
    quote: "Mindflix QA reduced our release validation effort by 75%. The AI generation is nothing short of magic, turning our Jira tickets into executable test suites overnight.",
    author: "Sarah Jenkins",
    title: "Engineering Manager, Stripe",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "We went from 3-week regression cycles to just 4 hours. The automated bug reporting with DOM snapshots has saved our developers countless hours of debugging.",
    author: "David Chen",
    title: "VP of Engineering, Vercel",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    quote: "Mindflix QA reduced our regression testing time by 70%. AI-generated Cypress scripts saved us days of manual work every sprint.",
    author: "Elena Rodriguez",
    title: "Lead QA Automation, Linear",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150"
  }
];

const TECH_IMAGES = [
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
  'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb',
  'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5',
  'https://images.unsplash.com/photo-1518770660439-4636190af475',
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d',
  'https://images.unsplash.com/photo-1461749280684-dccba630e2f6',
  'https://images.unsplash.com/photo-1504639725590-34d0984388bd'
];

const LandingPage = () => {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isAnnual, setIsAnnual] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  useEffect(() => {
    setBlogs(getBlogPosts());
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Offset for fixed header
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="landing-page">
      {/* Navigation Bar */}
      <nav className="landing-nav">
        <div className="landing-brand">
          <Cpu size={32} color="#f97316" />
          <h2>Mindflix <span className="text-gradient">QA</span></h2>
        </div>
        <div className="landing-nav-links">
          <button className="btn-text" onClick={() => scrollToSection('platform')}>Platform</button>
          <button className="btn-text" onClick={() => scrollToSection('solutions')}>Solutions</button>
          <button className="btn-text" onClick={() => scrollToSection('pricing')}>Pricing</button>
          <button className="btn-text" onClick={() => scrollToSection('resources')}>Resources</button>
          <button className="btn-text" onClick={() => scrollToSection('company')}>Company</button>
          <button className="btn-primary ml-4" onClick={() => navigate('/login')}>
            Login <ArrowRight size={18} />
          </button>
        </div>
      </nav>

{/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Ship Faster. Test Smarter. <br />
            <span className="text-gradient">Powered by AI.</span>
          </h1>
          <p className="hero-subtitle">
            Generate test cases, automate testing, detect bugs, and accelerate releases with AI-driven quality engineering.
          </p>
          <div className="hero-actions">
            <div className="primary-action-wrapper">
              <button className="btn-primary hero-btn" onClick={() => navigate('/login')}>
                Start Free Trial <ArrowRight size={20} className="ml-2" />
              </button>
              <p className="action-subtext">No credit card required</p>
            </div>
            <button className="btn-secondary hero-btn" style={{ height: 'fit-content', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <PlayCircle size={20} />
              Watch 2-Minute Demo
            </button>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <img src="/mockups/real_product.png" alt="Mindflix QA Dashboard" className="hero-dashboard-img" />
          
          <div className="floating-card float-tl">
            <span className="float-icon">✓</span> 95% Test Coverage
          </div>
          <div className="floating-card float-tr">
            <span className="float-icon">⚡</span> 1200 Tests Generated
          </div>
          <div className="floating-card float-bl">
            <span className="float-icon">🤖</span> AI Bug Detection
          </div>
          <div className="floating-card float-br">
            <span className="float-icon">🚀</span> 80% Faster Releases
          </div>
        </div>
      </section>

{/* Social Proof Section */}
      <section className="social-proof-section">
        <div className="social-proof-container">
          <div className="trust-metrics-row">
            <div className="trust-metric"><strong>500+</strong> Teams</div>
            <div className="trust-metric"><strong>10M+</strong> Tests Generated</div>
            <div className="trust-metric"><strong>99.9%</strong> Accuracy</div>
            <div className="trust-metric"><strong>70%</strong> Faster Releases</div>
          </div>

          <p className="trusted-by">TRUSTED BY ENGINEERING TEAMS WORLDWIDE</p>
          <div className="client-logos">
            <div className="logo-mock" role="img" aria-label="GitHub Logo" tabIndex="0" style={{fontFamily: 'system-ui', display: 'flex', alignItems: 'center', gap: '0.25rem'}}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
              GitHub
            </div>
            <div className="logo-mock" role="img" aria-label="Microsoft Logo" tabIndex="0" style={{fontFamily: 'Segoe UI', display: 'flex', alignItems: 'center', gap: '0.25rem'}}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.4 24H0V12.6h11.4V24zM24 24H12.6V12.6H24V24zM11.4 11.4H0V0h11.4v11.4zM24 11.4H12.6V0H24v11.4z"/></svg>
              Microsoft
            </div>
            <div className="logo-mock" role="img" aria-label="Google Cloud Logo" tabIndex="0" style={{fontFamily: 'Product Sans, sans-serif', fontWeight: '600'}}>
              Google Cloud
            </div>
            <div className="logo-mock" role="img" aria-label="Atlassian Logo" tabIndex="0" style={{fontFamily: 'Charlie Text, sans-serif'}}>
              Atlassian
            </div>
            <div className="logo-mock" role="img" aria-label="AWS Logo" tabIndex="0" style={{fontFamily: 'Amazon Ember, sans-serif', fontWeight: '800'}}>
              AWS
            </div>
          </div>
          
          <h3 className="testimonial-heading">💬 What Our Customers Say</h3>
          
          <div className="testimonial-container">
            <div className="testimonial-card" style={{ minHeight: '250px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div className="quote-icon">"</div>
              
              <div key={activeTestimonial} className="animate-fade" style={{flex: 1}}>
                <div className="star-rating">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                </div>
                <p className="testimonial-text">{TESTIMONIALS[activeTestimonial].quote}</p>
                <div className="testimonial-author">
                  <div className="author-avatar" style={{backgroundColor: '#e2e8f0', overflow: 'hidden'}}>
                    <img src={TESTIMONIALS[activeTestimonial].avatar} alt={TESTIMONIALS[activeTestimonial].author} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                  </div>
                  <div className="author-info">
                    <h4>{TESTIMONIALS[activeTestimonial].author}</h4>
                    <p>{TESTIMONIALS[activeTestimonial].title}</p>
                  </div>
                </div>
              </div>

              <div className="testimonial-controls" role="group" aria-label="Testimonial controls">
                <button className="carousel-btn" aria-label="Previous Testimonial" onClick={() => setActiveTestimonial((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1))}>
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <div className="testimonial-dots" role="tablist" aria-label="Testimonial Navigation">
                  {TESTIMONIALS.map((_, idx) => (
                    <button 
                      key={idx}
                      role="tab"
                      aria-selected={activeTestimonial === idx}
                      className={`dot ${activeTestimonial === idx ? 'active' : ''}`}
                      onClick={() => setActiveTestimonial(idx)}
                      aria-label={`Go to testimonial ${idx + 1}`}
                    />
                  ))}
                </div>
                <button className="carousel-btn" aria-label="Next Testimonial" onClick={() => setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length)}>
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

{/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="section-header">
          <h2 className="section-title">How Mindflix QA Works</h2>
          <p className="section-subtitle">A seamless pipeline from code commit to confident deployment.</p>
        </div>
        <div className="steps-container">
          <div className="step-card">
            <div className="step-number">1</div>
            <div className="step-icon"><GitBranch size={32} /></div>
            <h3>Connect Your Repository</h3>
          </div>
          <div className="step-arrow"><ArrowRight size={24} color="#cbd5e1" /></div>
          <div className="step-card">
            <div className="step-number">2</div>
            <div className="step-icon"><Sparkles size={32} /></div>
            <h3>Generate Tests with AI</h3>
          </div>
          <div className="step-arrow"><ArrowRight size={24} color="#cbd5e1" /></div>
          <div className="step-card">
            <div className="step-number">3</div>
            <div className="step-icon"><PlayCircle size={32} /></div>
            <h3>Execute Tests Automatically</h3>
          </div>
          <div className="step-arrow"><ArrowRight size={24} color="#cbd5e1" /></div>
          <div className="step-card">
            <div className="step-number">4</div>
            <div className="step-icon"><BarChart size={32} /></div>
            <h3>Review AI Insights</h3>
          </div>
          <div className="step-arrow"><ArrowRight size={24} color="#cbd5e1" /></div>
          <div className="step-card">
            <div className="step-number">5</div>
            <div className="step-icon"><Rocket size={32} /></div>
            <h3>Release with Confidence</h3>
          </div>
        </div>
      </section>

{/* Product Demo Section */}
      <section className="product-demo-section">
        <div className="section-header">
          <h2 className="section-title">From User Story to Production in Minutes</h2>
          <p className="section-subtitle">A fully autonomous QA pipeline driven by AI.</p>
        </div>
        
        <div className="demo-container">
          <div className="demo-strip">
            <div className="demo-text">
              <div className="demo-badge">Step 1</div>
              <h3>Generate Test Cases</h3>
              <p>Paste your user stories and our AI models will instantly convert them into robust, structured test cases covering functional, negative, and boundary scenarios.</p>
              <ul className="demo-feature-list">
                <li>✅ Generates 250+ test cases in seconds</li>
                <li>🧠 100% Edge Case Coverage</li>
                <li>🔗 Instant Jira Traceability</li>
              </ul>
            </div>
            <div className="demo-image">
              <img src="/mockups/real_product.png" alt="Test Case Generation Demo" />
            </div>
          </div>

          <div className="demo-strip reverse">
            <div className="demo-text">
              <div className="demo-badge">Step 2</div>
              <h3>Create Automation Scripts</h3>
              <p>With a single click, convert those test cases into highly robust, executable automation scripts for Playwright, Cypress, or Selenium.</p>
              <ul className="demo-feature-list">
                <li>✅ Native Playwright & Cypress</li>
                <li>⚡ Self-Healing Selectors</li>
                <li>⏱️ 90% Less Manual Effort</li>
              </ul>
            </div>
            <div className="demo-image">
              <img src="/mockups/automation_ui.png" alt="Automation Script Demo" />
            </div>
          </div>

          <div className="demo-strip">
            <div className="demo-text">
              <div className="demo-badge">Step 3 & 4</div>
              <h3>AI Detects Bugs & Creates Jira Tickets</h3>
              <p>Execute your tests via our CI/CD integrations. When failures occur, our AI analyzes the DOM and Network logs to pinpoint the bug, then automatically files a Jira ticket with screenshots attached.</p>
              <ul className="demo-feature-list">
                <li>🛡️ Network & DOM Snapshots</li>
                <li>🤖 Auto-assigned to Developers</li>
                <li>🚀 Works with CI/CD & GitHub</li>
              </ul>
            </div>
            <div className="demo-image">
              <img src="/mockups/jira.png" alt="Bug Detection & Jira Demo" />
            </div>
          </div>

          <div className="demo-cta-container" style={{textAlign: 'center', marginTop: '6rem'}}>
            <h3 style={{fontSize: '1.75rem', marginBottom: '1.5rem', fontWeight: 800, color: '#0f172a'}}>Ready to automate your QA?</h3>
            <button className="btn-primary hero-btn" onClick={() => navigate('/login')}>
              Start Free Trial <ArrowRight size={20} className="ml-2" />
            </button>
          </div>
        </div>
      </section>

{/* AI Features Section */}
      <section id="features" className="ai-features-section" style={{ position: 'relative' }}>
        <div className="ai-glow-1"></div>
        <div className="ai-glow-2"></div>

        <div className="section-header dark" style={{ position: 'relative', zIndex: 10 }}>
          <h2 className="section-title">One AI Platform.<br/>Five Powerful QA Agents.</h2>
          <p className="section-subtitle">A suite of intelligent agents designed to handle your entire QA lifecycle.</p>
          <div className="feature-stats" style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginTop: '2rem' }}>
            <div><strong style={{ color: '#fff', fontSize: '1.75rem' }}>500,000+</strong><br/><span style={{ color: '#94a3b8', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Test Cases Generated</span></div>
            <div><strong style={{ color: '#fff', fontSize: '1.75rem' }}>80%</strong><br/><span style={{ color: '#94a3b8', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Less Manual Testing</span></div>
          </div>
        </div>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon"><FileText size={48} /></div>
            <h3>Requirement Analyzer</h3>
            <p>Automatically detect gaps and ambiguities in your PRDs before coding starts.</p>
          </div>
          <div className="feature-card">
            <span className="card-badge popular">⚡ Popular</span>
            <div className="feature-icon"><ListChecks size={48} /></div>
            <h3>Smart Test Case Generator</h3>
            <p>Generate hundreds of functional and edge-case tests from Jira tickets instantly.</p>
          </div>
          <div className="feature-card">
            <span className="card-badge new">NEW</span>
            <div className="feature-icon"><Bug size={48} /></div>
            <h3>Bug Intelligence</h3>
            <p>Analyze DOM and Network logs to pinpoint exactly why a test failed.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><Activity size={48} /></div>
            <h3>Release Readiness</h3>
            <p>Get AI-driven risk scores and confidence metrics before every deployment.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><Code2 size={48} /></div>
            <h3>Cypress/Playwright Gen</h3>
            <p>Convert test cases into robust, executable automation scripts with one click.</p>
          </div>
          <div className="feature-card">
            <span className="card-badge popular">⚡ Popular</span>
            <div className="feature-icon"><Target size={48} /></div>
            <h3>Accessibility Scanner</h3>
            <p>Automatically detect deep WCAG compliance issues across your entire DOM.</p>
          </div>
        </div>
      </section>

{/* Services Section */}
      <section id="platform" className="services-section">
        <div className="section-header">
          <h2 className="section-title">AI-Powered Testing Capabilities</h2>
          <p className="section-subtitle">Comprehensive software testing solutions tailored for modern engineering teams.</p>
          <div className="services-stats">
            <div><strong>500K+</strong><span>Tests Generated</span></div>
            <div><strong>95%</strong><span>Accuracy</span></div>
            <div><strong>120+</strong><span>Enterprise Teams</span></div>
          </div>
        </div>
        <div className="services-grid">
          <div className="service-card group">
            <span className="service-badge popular">🔥 Most Popular</span>
            <div className="icon-wrapper blue-glow">
              <Code2 size={56} />
            </div>
            <h3>Test Automation</h3>
            <p>Generate reliable end-to-end tests for 🎭 Playwright, 🌲 Cypress, and 🟢 Selenium in minutes.</p>
            <span className="learn-more">Learn More <ArrowRight size={16} /></span>
          </div>
          <div className="service-card group">
            <div className="icon-wrapper orange-glow">
              <Zap size={56} />
            </div>
            <h3>Performance Testing</h3>
            <p>Simulate extreme user traffic to ensure your application scales flawlessly under load.</p>
            <span className="learn-more">Learn More <ArrowRight size={16} /></span>
          </div>
          <div className="service-card group">
            <div className="icon-wrapper green-glow">
              <ShieldCheck size={56} />
            </div>
            <h3>Security Testing</h3>
            <p>Automated vulnerability scanning to protect data and maintain strict compliance.</p>
            <span className="learn-more">Learn More <ArrowRight size={16} /></span>
          </div>
          <div className="service-card group">
            <span className="service-badge enterprise">🏢 Enterprise</span>
            <div className="icon-wrapper purple-glow">
              <Server size={56} />
            </div>
            <h3>API Testing & Integrations</h3>
            <p>Rigorous backend validation for microservices and third-party webhooks.</p>
            <span className="learn-more">Learn More <ArrowRight size={16} /></span>
          </div>
          <div className="service-card group">
            <div className="icon-wrapper pink-glow">
              <Smartphone size={56} />
            </div>
            <h3>Mobile App Testing</h3>
            <p>Cross-platform mobile testing on real iOS and Android devices.</p>
            <span className="learn-more">Learn More <ArrowRight size={16} /></span>
          </div>
          <div className="service-card group">
            <span className="service-badge new">✨ AI Powered</span>
            <div className="icon-wrapper cyan-glow">
              <Sparkles size={56} />
            </div>
            <h3>AI Bug Intelligence</h3>
            <p>Leverage Vision AI to automatically draft Jira tickets and replicate edge-case bugs.</p>
            <span className="learn-more">Learn More <ArrowRight size={16} /></span>
          </div>
        </div>
      </section>

{/* Why Choose Us Section */}
      <section id="solutions" className="why-us-section">
        <div className="why-us-container">
          <div className="why-us-text">
            <h2 className="section-title text-left">Why Choose Mindflix QA?</h2>
            <p className="why-us-description">
              We go beyond traditional outsourcing. Our platform integrates directly into your CI/CD pipeline, combining elite human QA expertise with cutting-edge AI automation.
            </p>
            <ul className="why-us-list">
              <li><CheckCircle2 color="#10b981" size={20} /> Over 500+ successful projects delivered.</li>
              <li><CheckCircle2 color="#10b981" size={20} /> AI-driven test script generation.</li>
              <li><CheckCircle2 color="#10b981" size={20} /> Seamless Jira and GitHub integration.</li>
              <li><CheckCircle2 color="#10b981" size={20} /> Dedicated ISTQB certified testing engineers.</li>
            </ul>
          </div>
            <div className="why-us-stats">
              <div className="stat-card">
                <h4>95%</h4>
                <p>Test Automation Accuracy</p>
              </div>
              <div className="stat-card">
                <h4>10x</h4>
                <p>Faster Test Creation</p>
              </div>
              <div className="stat-card">
                <h4>70%</h4>
                <p>Less Manual Testing</p>
              </div>
              <div className="stat-card">
                <h4>500+</h4>
                <p>Engineering Teams</p>
              </div>
            </div>
        </div>
      </section>

{/* About Company & Founder Section */}
      <section id="company" className="about-founder-section">
        <div className="about-container">
          <div className="about-company">
            <h2 className="section-title text-left">Why We Built Mindflix QA</h2>
            <ul className="mission-list">
              <li>Manual <strong style={{color: '#0f172a'}}>regression testing</strong> slows releases.</li>
              <li><strong style={{color: '#0f172a'}}>Flaky UI tests</strong> waste engineering time.</li>
              <li>AI should accelerate QA—not replace engineers.</li>
            </ul>
            <p className="mission-statement" style={{fontSize: '1.2rem', color: '#3b82f6', fontWeight: 600, margin: '2rem 0'}}>
              We're turning QA from a bottleneck into a competitive advantage.
            </p>
            
            <div className="company-metrics-pills">
              <span className="metric-pill">🚀 50x Faster Test Creation</span>
              <span className="metric-pill">🏢 Built for Engineering Teams</span>
              <span className="metric-pill">🤖 AI-Native QA Platform</span>
              <span className="metric-pill">⚡ Supports Playwright • Cypress • Selenium</span>
            </div>
          </div>
          <div className="founder-testimonial">
            <div className="founder-card">
              <div className="founder-vision-tag">💡 Founder's Vision</div>
              <p className="founder-quote">
                "We believe the future of Quality Assurance is AI-powered. Our mission is to empower engineering teams with intelligent testing that accelerates releases, improves software quality, and reduces manual effort. By combining AI with modern automation, we're building a platform that helps teams detect issues earlier, make smarter decisions, and deliver exceptional digital experiences with confidence."
              </p>
              <div className="founder-info">
                <div className="founder-avatar">
                  <img src="/mockups/founder_real.jpg" alt="Rahul Yadav, Founder & CEO" />
                </div>
                <div>
                  <h4>RAHUL Y.</h4>
                  <p>Founder & CEO, Mindflix QA</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

{/* Pricing Section */}
      <section id="pricing" className="pricing-section">
        <div className="section-header">
          <h2 className="section-title">Transparent Pricing</h2>
          <p className="section-subtitle">Scale your QA effortlessly. No hidden fees, no complex tiers.</p>
          
          <div className="billing-toggle">
            <span className={!isAnnual ? 'active' : ''}>Monthly</span>
            <button className={`toggle-switch ${isAnnual ? 'annual' : ''}`} onClick={() => setIsAnnual(!isAnnual)} aria-label="Toggle billing cycle">
              <span className="slider"></span>
            </button>
            <span className={isAnnual ? 'active' : ''}>Annual <span className="save-badge">Save 20%</span></span>
          </div>
        </div>
        
        <div className="pricing-grid">
          {/* Free Tier */}
          <div className="pricing-card">
            <h3>Free</h3>
            <div className="price"><span>$</span>0<span>/mo</span></div>
            <p className="pricing-desc">Perfect for individual developers evaluating AI automation.</p>
            <ul className="pricing-features">
              <li><CheckCircle2 size={16} color="#94a3b8" /> 1 Project</li>
              <li><CheckCircle2 size={16} color="#94a3b8" /> 100 Test Runs / month</li>
              <li><CheckCircle2 size={16} color="#94a3b8" /> AI Test Generation</li>
              <li><CheckCircle2 size={16} color="#94a3b8" /> Community Support</li>
            </ul>
            <button className="btn-outline w-100 mt-auto">Start Free</button>
          </div>
          
          {/* Starter Tier */}
          <div className="pricing-card">
            <h3>Starter</h3>
            <div className="price"><span>$</span>{isAnnual ? '49' : '59'}<span>/mo</span></div>
            <p className="pricing-desc">Save 40+ QA hours every month. Built for small teams.</p>
            <ul className="pricing-features">
              <li><CheckCircle2 size={16} color="#10b981" /> 5 Projects</li>
              <li><CheckCircle2 size={16} color="#10b981" /> 2,000 Test Runs / month</li>
              <li><CheckCircle2 size={16} color="#10b981" /> AI Playwright & Cypress Generator</li>
              <li><CheckCircle2 size={16} color="#10b981" /> Basic GitHub & Jira Sync</li>
            </ul>
            <button className="btn-secondary w-100 mt-auto">Get Started</button>
          </div>

          {/* Professional Tier */}
          <div className="pricing-card popular">
            <div className="popular-badge">Most Popular</div>
            <h3>Professional</h3>
            <div className="price"><span>$</span>{isAnnual ? '149' : '189'}<span>/mo</span></div>
            <p className="pricing-desc">Reduce regression time by 70%. For growing organizations.</p>
            <ul className="pricing-features">
              <li><CheckCircle2 size={16} color="#3b82f6" /> Unlimited Projects</li>
              <li><CheckCircle2 size={16} color="#3b82f6" /> 15,000 Test Runs / month</li>
              <li><CheckCircle2 size={16} color="#3b82f6" /> AI API Test Generation</li>
              <li><CheckCircle2 size={16} color="#3b82f6" /> Accessibility Scanning</li>
              <li><CheckCircle2 size={16} color="#3b82f6" /> Advanced CI/CD Integrations</li>
            </ul>
            <button className="btn-primary w-100 mt-auto">Start Free Trial</button>
          </div>

          {/* Enterprise Tier */}
          <div className="pricing-card">
            <h3>Enterprise</h3>
            <div className="price">Custom</div>
            <p className="pricing-desc">Unlimited capacity, private cloud, and dedicated AI models.</p>
            <ul className="pricing-features">
              <li><CheckCircle2 size={16} color="#0f172a" /> Unlimited Seats</li>
              <li><CheckCircle2 size={16} color="#0f172a" /> Dedicated AI Models</li>
              <li><CheckCircle2 size={16} color="#0f172a" /> Private Cloud / On-Premise</li>
              <li><CheckCircle2 size={16} color="#0f172a" /> 24x7 Support & SLA</li>
              <li><CheckCircle2 size={16} color="#0f172a" /> SOC2 Compliance</li>
            </ul>
            <button className="btn-dark w-100 mt-auto">Let's Talk →</button>
          </div>
        </div>

        <div className="trust-badges-container">
          <div className="trust-badge">
            <span style={{color: '#f59e0b', fontSize: '1.2rem'}}>★★★★★</span>
            <span>Trusted by QA Teams</span>
          </div>
          <div className="trust-badge">
            <ShieldCheck size={20} color="#10b981" />
            <span>SOC2 Ready</span>
          </div>
          <div className="trust-badge">
            <Activity size={20} color="#3b82f6" />
            <span>99.9% Uptime</span>
          </div>
          <div className="trust-badge">
            <CheckCircle2 size={20} color="#64748b" />
            <span>Cancel Anytime</span>
          </div>
        </div>
      </section>

{/* FAQ Section */}
      <section className="faq-section">
        <div className="faq-container">
          <div className="section-header">
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>
          <div className="faq-grid">
            <details className="faq-item">
              <summary><h4>Is there a free trial?</h4><ChevronDown className="faq-icon" size={20} /></summary>
              <div className="faq-answer">
                <p>Yes! Our Professional plan comes with a 14-day free trial, and you don't need a credit card to start. You can also use our Free tier forever.</p>
              </div>
            </details>
            <details className="faq-item">
              <summary><h4>Which frameworks are supported?</h4><ChevronDown className="faq-icon" size={20} /></summary>
              <div className="faq-answer">
                <p>Mindflix QA AI can currently generate production-ready code for Playwright, Cypress, and Selenium. We are constantly adding support for more.</p>
              </div>
            </details>
            <details className="faq-item">
              <summary><h4>Can I cancel anytime?</h4><ChevronDown className="faq-icon" size={20} /></summary>
              <div className="faq-answer">
                <p>Absolutely. You can upgrade, downgrade, or cancel your plan at any time directly from your billing dashboard. No questions asked.</p>
              </div>
            </details>
            <details className="faq-item">
              <summary><h4>Do you support self-hosting?</h4><ChevronDown className="faq-icon" size={20} /></summary>
              <div className="faq-answer">
                <p>Yes, self-hosting and private cloud deployments are available on our Enterprise plan. Contact our sales team to discuss your security requirements.</p>
              </div>
            </details>
          </div>
        </div>
      </section>

{/* Latest Articles Section */}
      {blogs.length > 0 && (
        <section id="resources" className="blog-section">
          <div className="section-header">
            <h2 className="section-title">Latest from the QA Blog</h2>
            <p className="section-subtitle">Insights, release notes, and technical deep dives generated by Mindflix AI.</p>
          </div>
          <div className="blog-layout-container">
            {/* Featured Post */}
            {blogs.length > 0 && (() => {
              const featuredBlog = blogs[0];
              const numMatch = featuredBlog.id?.toString().match(/\d+/);
              const imgIndex = numMatch ? parseInt(numMatch[0]) % TECH_IMAGES.length : (featuredBlog.id?.length || 0) % TECH_IMAGES.length;
              const imgUrl = `${TECH_IMAGES[imgIndex]}?auto=format&fit=crop&q=80&w=1200`;
              const readTime = featuredBlog.readTime || Math.ceil((featuredBlog.content?.length || 0) / 1000) + ' min read';

              return (
                <div 
                  key={featuredBlog.id} 
                  className="featured-blog-card"
                  onClick={() => navigate(`/blog/${featuredBlog.id}`)}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="featured-blog-image">
                    <img 
                      src={imgUrl} 
                      alt="Featured Blog Cover" 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                    <div className="blog-badge featured">{featuredBlog.category || 'Featured'}</div>
                  </div>
                  
                  <div className="featured-blog-content">
                    <div className="blog-meta">
                      <div className="meta-item">
                        <Calendar size={14} />
                        {new Date(featuredBlog.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                      </div>
                      <div className="meta-item">
                        <Clock size={14} />
                        {readTime}
                      </div>
                    </div>

                    <h3 className="featured-blog-title">{featuredBlog.title}</h3>
                    <p className="featured-blog-excerpt">{featuredBlog.excerpt}</p>

                    <div className="blog-tags">
                      {featuredBlog.tags?.map((tag, i) => (
                        <span key={i} className="blog-tag">{tag}</span>
                      ))}
                    </div>
                    
                    <button className="btn-outline mt-auto" style={{width: 'fit-content', marginTop: '2rem'}}>Read Article <ArrowRight size={16} style={{marginLeft: '0.5rem'}} /></button>
                  </div>
                </div>
              );
            })()}

            {/* Standard Grid */}
            <div className="blog-grid">
              {blogs.slice(1).map((blog) => {
                const numMatch = blog.id?.toString().match(/\d+/);
                const imgIndex = numMatch ? parseInt(numMatch[0]) % TECH_IMAGES.length : (blog.id?.length || 0) % TECH_IMAGES.length;
                const imgUrl = `${TECH_IMAGES[imgIndex]}?auto=format&fit=crop&q=80&w=800`;
                const readTime = blog.readTime || Math.ceil((blog.content?.length || 0) / 1000) + ' min read';

                return (
                  <div 
                    key={blog.id} 
                    className="blog-card"
                    onClick={() => navigate(`/blog/${blog.id}`)}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="blog-image">
                      <img 
                        src={imgUrl} 
                        alt="Blog Cover" 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                      />
                      <div className="blog-badge">{blog.category || 'Mindflix QA'}</div>
                    </div>
                    
                    <div className="blog-content">
                      <div className="blog-meta">
                        <div className="meta-item">
                          <Calendar size={14} />
                          {new Date(blog.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </div>
                        <div className="meta-item">
                          <Clock size={14} />
                          {readTime}
                        </div>
                      </div>

                      <h3 className="blog-title">{blog.title}</h3>
                      <p className="blog-excerpt">{blog.excerpt}</p>

                      <div className="blog-tags">
                        {blog.tags?.map((tag, i) => (
                          <span key={i} className="blog-tag">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer id="company" className="landing-footer mega-footer">
        {/* Tier 1: Pre-Footer CTA */}
        <div className="footer-cta-section">
          <div className="footer-cta-content">
            <h2>Ready to Build Smarter QA?</h2>
            <p>AI-powered testing for modern engineering teams.</p>
            <div className="footer-cta-buttons">
              <button className="btn-primary" onClick={() => navigate('/login')}>Start Free Trial</button>
              <button className="btn-secondary" onClick={() => setIsContactModalOpen(true)}>Book Demo</button>
            </div>
          </div>
        </div>

        <div className="footer-separator"></div>

        <div className="footer-container">
          {/* Tier 2: 5-Column Navigation Grid */}
          <div className="footer-brand-col">
            <div className="landing-brand">
              <Cpu size={24} color="#f97316" />
              <h2>Mindflix <span className="text-gradient">QA</span></h2>
            </div>
            <p className="footer-description">
              Build, test, and ship software faster with AI-powered quality engineering.
            </p>
            <div className="footer-social-stack">
              <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">GitHub</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">LinkedIn</a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">X (Twitter)</a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">YouTube</a>
            </div>
          </div>
          
          <div className="footer-links">
            <h4>Platform</h4>
            <ul>
              <li><a href="#features">AI Test Generation</a></li>
              <li><a href="/features/automation-testing" onClick={(e) => { e.preventDefault(); navigate('/features/automation-testing'); }}>Automation Testing</a></li>
              <li><a href="/features/api-testing" onClick={(e) => { e.preventDefault(); navigate('/features/api-testing'); }}>API Testing</a></li>
              <li><a href="#features">Accessibility</a></li>
              <li><a href="#features">AI Bug Intelligence</a></li>
              <li><a href="#pricing">Pricing</a></li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h4>Resources</h4>
            <ul>
              <li><a href="/docs" onClick={(e) => { e.preventDefault(); navigate('/docs'); }}>Documentation</a></li>
              <li><a href="/blog/1" onClick={(e) => { e.preventDefault(); navigate('/blog/1'); }}>Blog</a></li>
              <li><a href="/docs" onClick={(e) => { e.preventDefault(); navigate('/docs'); }}>API</a></li>
              <li><a href="/release-notes" onClick={(e) => { e.preventDefault(); navigate('/release-notes'); }}>Release Notes</a></li>
              <li><a href="/support" onClick={(e) => { e.preventDefault(); navigate('/support'); }}>Support</a></li>
              <li><a href="/status" onClick={(e) => { e.preventDefault(); navigate('/status'); }}>Status</a></li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h4>Company</h4>
            <ul>
              <li><a href="#company">About Us</a></li>
              <li><a href="#company">Careers</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setIsContactModalOpen(true); }}>Contact</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Legal</h4>
            <ul>
              <li><a href="/legal/privacy" onClick={(e) => { e.preventDefault(); navigate('/legal/privacy'); }}>Privacy Policy</a></li>
              <li><a href="/legal/terms" onClick={(e) => { e.preventDefault(); navigate('/legal/terms'); }}>Terms of Service</a></li>
              <li><a href="/legal/cookies" onClick={(e) => { e.preventDefault(); navigate('/legal/cookies'); }}>Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Tier 4: Copyright Row */}
        <div className="footer-bottom">
          <div className="copyright">
            <p>&copy; {new Date().getFullYear()} Mindflix QA</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
      />
    </div>
  );
};

export default LandingPage;
