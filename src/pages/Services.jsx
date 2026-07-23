import { TestTube, Smartphone, Search, Globe, Shield, Activity } from 'lucide-react';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <TestTube size={32} />,
      title: "Automated Testing",
      description: "Speed up your release cycles with robust test automation. We utilize industry-standard tools alongside AI to ensure reliable regression testing."
    },
    {
      icon: <Search size={32} />,
      title: "Manual Testing",
      description: "Uncover hidden issues with exploratory manual testing. Our QA experts identify UX flaws and edge cases that automated scripts might overlook."
    },
    {
      icon: <Globe size={32} />,
      title: "Web App Testing",
      description: "Ensure your web applications function flawlessly across all modern browsers, operating systems, and network conditions."
    },
    {
      icon: <Smartphone size={32} />,
      title: "Mobile App Testing",
      description: "Comprehensive testing on real iOS and Android devices. We validate performance, responsiveness, and user experience on every screen size."
    },
    {
      icon: <Activity size={32} />,
      title: "Performance Testing",
      description: "Simulate high traffic loads to identify system bottlenecks. Ensure your infrastructure can scale and handle peak demand seamlessly."
    },
    {
      icon: <Shield size={32} />,
      title: "Security Testing",
      description: "Safeguard your software against potential vulnerabilities. We conduct deep security audits to protect your data and user privacy."
    }
  ];

  return (
    <div className="services-page animate-fade-in">
      <div className="glow-circle glow-1" style={{ top: '20%', left: '-10%' }}></div>
      <div className="glow-circle glow-2" style={{ top: '60%', right: '-10%' }}></div>

      <div className="container">
        <div className="page-header">
          <h1 className="page-title">QA & Testing <span className="text-gradient">Services</span></h1>
          <p className="page-subtitle">A full-cycle software testing approach covering web, mobile, desktop, and complex enterprise solutions.</p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`service-card glass-panel delay-${(index % 3 + 1) * 100}`}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
