import { Cpu, Menu, X } from 'lucide-react';
import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [activeHash, setActiveHash] = useState('#home');
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '#home' },
    { name: 'Services', path: '#services' },
    { name: 'Contact', path: '#contact' }
  ];

  const handleScroll = (path) => {
    setActiveHash(path);
    setIsOpen(false);
  };

  return (
    <nav className="navbar glass-panel">
      <div className="container navbar-container">
        <a href="#home" className="navbar-logo" onClick={() => handleScroll('#home')}>
          <Cpu className="logo-icon" />
          <span className="logo-text">Test<span className="text-gradient">Mind</span></span>
        </a>

        {/* Desktop Nav */}
        <div className="desktop-nav">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.path} 
              className={`nav-link ${activeHash === link.path ? 'active' : ''}`}
              onClick={() => handleScroll(link.path)}
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className="btn-primary" onClick={() => handleScroll('#contact')}>Get Started</a>
        </div>

        {/* Mobile Nav Toggle */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="mobile-nav glass-panel">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.path} 
              className={`mobile-link ${activeHash === link.path ? 'active' : ''}`}
              onClick={() => handleScroll(link.path)}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
