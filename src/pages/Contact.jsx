import { Mail, MapPin, Phone, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page animate-fade-in">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Get In <span className="text-gradient">Touch</span></h1>
          <p className="page-subtitle">Ready to elevate your QA? We're here to help you achieve flawless software delivery.</p>
        </div>

        <div className="contact-content">
          <div className="contact-info glass-panel delay-100">
            <h2>Contact Information</h2>
            <p className="info-desc">Fill out the form and our team will get back to you within 24 hours.</p>
            
            <div className="info-items">
              <div className="info-item">
                <div className="info-icon"><Phone size={24} /></div>
                <div>
                  <h4>Phone</h4>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon"><Mail size={24} /></div>
                <div>
                  <h4>Email</h4>
                  <p>hello@mindflixai.com</p>
                </div>
              </div>
              
              <div className="info-item">
                <div className="info-icon"><MapPin size={24} /></div>
                <div>
                  <h4>Location</h4>
                  <p>San Francisco, CA<br/>Remote Global</p>
                </div>
              </div>
            </div>
            
            <div className="glow-circle glow-1" style={{ width: '300px', height: '300px', bottom: '-50px', right: '-50px', opacity: 0.2 }}></div>
          </div>

          <div className="contact-form-container glass-panel delay-200">
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" placeholder="John Doe" />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="john@company.com" />
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" placeholder="How can we help?" />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="5" placeholder="Tell us about your project requirements..."></textarea>
              </div>
              
              <button type="submit" className="btn-primary submit-btn">
                <span>Send Message</span>
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
