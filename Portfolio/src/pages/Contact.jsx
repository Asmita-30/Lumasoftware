
import React, { useState } from 'react';
import { 
  MapPin, 
  Mail, 
  Phone, 
  Clock, 
  Send,
  CheckCircle,
  Loader,
  Sparkles,
  ChevronRight,
  AlertCircle
} from 'lucide-react';
// Import social icons from react-icons/fa (Font Awesome)
import { 
  FaFacebook, 
  FaTwitter, 
  FaLinkedin, 
  FaYoutube, 
  FaInstagram 
} from 'react-icons/fa';
import './Contact.css';
import contactBg from '../assets/image/main3.png';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(false);

    // Prepare email content
    const subject = `Contact Form: ${formData.subject}`;
    const body = `
Name: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject}

Message:
${formData.message}

---
This message was sent from the LumeSoft Contact Form.
    `;

    // Create mailto link
    const mailtoLink = `mailto:ceo@lumesoftai.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Try to open email client
    try {
      window.location.href = mailtoLink;
      
      // Simulate successful submission
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        
        setTimeout(() => {
          setSubmitSuccess(false);
        }, 5000);
      }, 1000);
    } catch (error) {
      setSubmitError(true);
      setIsSubmitting(false);
      setTimeout(() => {
        setSubmitError(false);
      }, 5000);
    }
  };

  const contactInfo = [
    {
      icon: <MapPin size={24} />,
      title: 'Visit Us',
      details: ['Mumbai, Maharashtra, India']
    },
    {
      icon: <Mail size={24} />,
      title: 'Email Us',
      details: ['ceo@lumesoftai.in']
    },
    {
      icon: <Phone size={24} />,
      title: 'Call Us',
      details: ['+91-9892147767']
    },
    {
      icon: <Clock size={24} />,
      title: 'Working Hours',
      details: ['Mon - Fri: 9:00 AM - 6:00 PM', 'Sat - Sun: By Appointment']
    }
  ];

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        {/* Header with Background */}
        <div className="contact-header" style={{ backgroundImage: `url(${contactBg})` }}>
          <div className="header-overlay"></div>
          <div className="header-content">
            <span className="contact-badge">
              <Sparkles size={16} />
              Get in Touch
            </span>
            <h2 className="contact-title">Let's Build Something Amazing</h2>
            <p className="contact-subtitle">
              Have a project in mind? We'd love to hear about it. Reach out to us and let's create something extraordinary together.
            </p>
          </div>
          <div className="header-shapes">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
            <div className="shape shape-3"></div>
          </div>
        </div>

        {/* Contact Content */}
        <div className="contact-content-wrapper">
          <div className="contact-grid">
            {/* Contact Info Cards */}
            <div className="contact-info-section">
              {contactInfo.map((info, index) => (
                <div 
                  className="contact-info-card" 
                  key={index}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="info-icon-wrapper">
                    <span className="info-icon">{info.icon}</span>
                  </div>
                  <div className="info-content">
                    <h3 className="info-title">{info.title}</h3>
                    {info.details.map((detail, idx) => (
                      <p className="info-detail" key={idx}>{detail}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Contact Form */}
            <div className="contact-form-section">
              <div className="form-card">
                <h3 className="form-title">Send Us a Message</h3>
                <p className="form-subtitle">We'll get back to you within 24 hours</p>
                
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="form-input"
                    />
                    <div className="input-glow"></div>
                  </div>
                  
                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="form-input"
                    />
                    <div className="input-glow"></div>
                  </div>
                  
                  <div className="form-group">
                    <input
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="form-input"
                    />
                    <div className="input-glow"></div>
                  </div>
                  
                  <div className="form-group">
                    <textarea
                      name="message"
                      placeholder="Your Message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="form-textarea"
                    />
                    <div className="input-glow"></div>
                  </div>
                  
                  {submitError && (
                    <div className="form-error-message">
                      <AlertCircle size={18} />
                      <span>Failed to open email. Please try again or email us directly at ceo@lumesoftai.in</span>
                    </div>
                  )}
                  
                  <button 
                    type="submit" 
                    className="submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="btn-loading">
                        <Loader size={18} className="spinner" />
                        Sending...
                      </span>
                    ) : submitSuccess ? (
                      <span className="btn-success">
                        <CheckCircle size={18} />
                        Message Sent!
                      </span>
                    ) : (
                      <span className="btn-text">
                        Send Message
                        <Send size={18} className="btn-arrow" />
                      </span>
                    )}
                  </button>
                </form>

                {/* Social Links */}
                <div className="social-links">
                  <span className="social-label">Connect with us</span>
                  <div className="social-icons">
                    <a href="#" className="social-icon" aria-label="Facebook">
                      <FaFacebook size={20} />
                    </a>
                    <a href="#" className="social-icon" aria-label="Twitter">
                      <FaTwitter size={20} />
                    </a>
                    <a href="#" className="social-icon" aria-label="LinkedIn">
                      <FaLinkedin size={20} />
                    </a>
                    <a href="#" className="social-icon" aria-label="YouTube">
                      <FaYoutube size={20} />
                    </a>
                    <a href="#" className="social-icon" aria-label="Instagram">
                      <FaInstagram size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;