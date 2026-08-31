import { useEffect } from "react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUp,
  ChevronRight
} from "lucide-react";
import "./Footer.css";
import logoImage from "../assets/image/logo.jpeg";
// Remove: import footerBg from "../assets/image/enjoy.png";

export default function Footer() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".animate-on-scroll");
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Products", href: "/products" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const socialIcons = [
    { icon: "linkedin", href: "https://www.linkedin.com/in/aditi-bariar/", label: "LinkedIn" },
  ];

  const renderSocialIcon = (iconName, size = 20) => {
    switch(iconName) {
      case 'linkedin':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <footer
      className="footer"
      // Remove the backgroundImage style
    >
      {/* Animated Background Elements */}
      <div className="footer-bg-animation">
        <div className="floating-circle circle-1"></div>
        <div className="floating-circle circle-2"></div>
        <div className="floating-circle circle-3"></div>
        <div className="floating-circle circle-4"></div>
        
        {/* Floating Particles */}
        <div className="particle particle-1"></div>
        <div className="particle particle-2"></div>
        <div className="particle particle-3"></div>
        <div className="particle particle-4"></div>
        
        {/* Glow Lines */}
        <div className="glow-line glow-line-1"></div>
        <div className="glow-line glow-line-2"></div>
      </div>
      
      {/* Main Footer Content */}
      <div className="footer-container">
        {/* Back to Top Button */}
        <button className="back-to-top" onClick={scrollToTop} aria-label="Back to top">
          <ArrowUp size={18} />
        </button>

        <div className="footer-grid">
         
          <div className="footer-brand animate-on-scroll">
            <div className="footer-logo">
              <div className="footer-logo-icon">
                <img 
                  src={logoImage} 
                  alt="LUME Logo" 
                  className="footer-logo-image"
                />
              </div>
            </div>
            <p className="footer-description">
              Innovate. Progress. Empower.
            </p>
            
            
            <div className="footer-social">
              {socialIcons.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="social-link"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  {renderSocialIcon(social.icon, 20)}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column animate-on-scroll">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href}>
                    <ChevronRight size={12} className="link-icon" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-column animate-on-scroll">
            <h4 className="footer-title">Contact</h4>
            <ul className="footer-contact">
              <li className="contact-item">
                <div className="contact-icon-wrapper">
                  <Mail size={16} />
                </div>
                <a href="mailto:ceo@lumesoftai.in">ceo@lumesoftai.in</a>
              </li>
              <li className="contact-item">
                <div className="contact-icon-wrapper">
                  <Phone size={16} />
                </div>
                <a href="tel:+919892147767">+91-9892147767</a>
              </li>
              <li className="contact-item">
                <div className="contact-icon-wrapper">
                  <MapPin size={16} />
                </div>
                <span>Mumbai, Maharashtra, India</span>
              </li>
            </ul>
          </div>
        </div>

        
        <div className="footer-bottom">
          <p className="footer-copyright">
            © Copyright {currentYear} <span className="highlight">Lume Software</span>. All Rights Reserved.
          </p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <span className="divider">|</span>
            <a href="#">Terms of Service</a>
            {/* <span className="divider">|</span>
            <a href="#">Cookies</a> */}
          </div>
        </div>

    
        <div className="footer-credit">
          <span>Designed and Developed by</span>
          <span className="credit-separator">✦</span>
          <a 
            href="https://adrixcore.vercel.app/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="adrix-link"
          >
            Adrix Core
          </a>
        </div>
      </div>
    </footer>
  );
}