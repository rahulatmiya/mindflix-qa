import { useState, useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import './ContactModal.css';

const ContactModal = ({ isOpen, onClose }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Auto close after 3 seconds of success
      setTimeout(() => {
        handleClose();
      }, 3000);
    }, 1500);
  };

  const handleClose = () => {
    setIsSuccess(false);
    setIsSubmitting(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={handleClose}>
      <div className="contact-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={handleClose} aria-label="Close modal">
          <X size={24} />
        </button>

        {isSuccess ? (
          <div className="modal-success">
            <CheckCircle2 size={64} color="#22c55e" />
            <h3>Request Received!</h3>
            <p>Thanks for reaching out to Mindflix QA. Our team will get back to you within 24 hours.</p>
          </div>
        ) : (
          <>
            <div className="modal-header">
              <h3>Get in touch</h3>
              <p>Fill out the form below and we'll schedule a time to chat about your QA needs.</p>
            </div>
            
            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name *</label>
                  <input type="text" id="firstName" required placeholder="Jane" />
                </div>
                <div className="form-group">
                  <label htmlFor="lastName">Last Name *</label>
                  <input type="text" id="lastName" required placeholder="Doe" />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Work Email *</label>
                <input type="email" id="email" required placeholder="jane@company.com" />
              </div>

              <div className="form-group">
                <label htmlFor="company">Company Name</label>
                <input type="text" id="company" placeholder="Acme Corp" />
              </div>

              <div className="form-group">
                <label htmlFor="message">How can we help? *</label>
                <textarea 
                  id="message" 
                  rows="4" 
                  required 
                  placeholder="Tell us about your current testing challenges..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn-primary modal-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ContactModal;
