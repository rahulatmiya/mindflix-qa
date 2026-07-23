import { Cpu, Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <a href="#home" className="navbar-logo">
            <Cpu className="logo-icon" />
            <span className="logo-text">Test<span className="text-gradient">Mind</span></span>
          </a>
          <p className="footer-desc">
            A software QA company dedicated to helping teams deliver stable, release-ready software through manual and automated testing.
          </p>
        </div>
        
        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p><Mail size={16} /> info@mindflix.com</p>
          <p><Phone size={16} /> +1 (555) 123-4567</p>
          <p><MapPin size={16} /> San Francisco, CA</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} TestMind. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
