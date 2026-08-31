
import { useEffect, useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Header.css";
import logoImage from "../assets/image/logo.jpeg";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Products", path: "/products" },
    { name: "About Us", path: "/about" },
  ];

  const handleNavClick = (path) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  // Check if link is active
  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <nav className="navbar">
          {/* Logo - Left Aligned */}
          <div className="logo" onClick={() => navigate("/")}>
            <div className="logo-icon">
              <img 
                src={logoImage} 
                alt="LUME Logo" 
                className="logo-image"
              />
            </div>
            {/* <span className="logo-text">LUME</span> */}
          </div>

          {/* Desktop Navigation */}
          <div className="nav-links">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`nav-link ${isActive(link.path) ? "active" : ""}`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/contact" className="contact-btn">
              <span>Contact</span>
              <Sparkles size={16} />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-overlay ${mobileMenuOpen ? "active" : ""}`}>
        <div className="mobile-menu">
          <div className="mobile-menu-header">
            <div className="logo" onClick={() => handleNavClick("/")}>
              <div className="logo-icon">
                <img 
                  src={logoImage} 
                  alt="LUME Logo" 
                  className="logo-image"
                />
              </div>
              {/* <span className="logo-text"></span> */}
            </div>
            <button
              className="mobile-close-btn"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            >
              <X size={28} />
            </button>
          </div>
          <div className="mobile-nav-links">
            {navLinks.map((link, index) => (
              <Link
                key={link.name}
                to={link.path}
                className={`mobile-nav-link ${isActive(link.path) ? "active" : ""}`}
                onClick={() => handleNavClick(link.path)}
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="mobile-contact-btn"
              onClick={() => handleNavClick("/contact")}
            >
              Let's Talk ✨
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}



