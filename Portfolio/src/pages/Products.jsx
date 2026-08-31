import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  ChevronRight,
  Building2,
  Mic,
  CheckCircle,
  Award,
  Rocket,
  Target
} from 'lucide-react';
import './Products.css';
import saarthiLogo from '../assets/image/saarthi_logo.png';
import ailaLogo from '../assets/image/Aila-Voice_logo.jpg.jpeg';
import productsBg from '../assets/image/main1.png';

const Products = () => {
  const navigate = useNavigate();

  const productsData = [
    {
      id: 'saarthi',
      name: 'Saarthi ERP',
      logo: saarthiLogo,
      tagline: 'Empowering Educational & Coaching Excellence',
      shortDesc: 'All-in-one SaaS platform for educational institutions, coaching centers, and consultants.',
      gradient: 'linear-gradient(135deg, #00D4FF, #8B5CF6)',
      bgGradient: 'linear-gradient(135deg, rgba(0,212,255,0.08), rgba(139,92,246,0.08))',
      keyPoints: [
        'Unified Academic & HR Management',
        'Multi-Tenant Architecture',
        'Integrated E-Commerce & Subscriptions',
        'Role-Based Access Control',
        'Automated Invoicing & Reports'
      ],
      path: '/saarthi',
      icon: <Building2 size={24} />
    },
    {
      id: 'aila',
      name: 'Aila-Voice',
      logo: ailaLogo,
      tagline: 'Stop Typing. Start Doing.',
      shortDesc: 'Intelligent voice-first personal secretary that captures tasks, structures notes, and organizes your life hands-free.',
      gradient: 'linear-gradient(135deg, #00B4D8, #D946EF)',
      bgGradient: 'linear-gradient(135deg, rgba(0,180,216,0.08), rgba(217,70,239,0.08))',
      keyPoints: [
        'Voice-First Task Capture',
        'Intelligent NLP Processing',
        'Collaborative Workspaces',
        'Privacy by Design',
        'Real-Time Transcription'
      ],
      path: '/aila-voice',
      icon: <Mic size={24} />
    }
  ];

  const handleKnowMore = (path) => {
    // Open in new tab
    window.open(path, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="products-section" id="products">
      <div className="products-container">
        {/* Header with Background Image */}
        <div className="products-header">
          <div className="header-bg-overlay">
            <img src={productsBg} alt="Products Background" className="header-bg-image" />
          </div>
          <div className="header-overlay-light"></div>
          <div className="header-content">
            <span className="products-badge">
              <Sparkles size={14} />
              Our Products
            </span>
            <h2 className="products-title">Innovative Solutions Built for Impact</h2>
            <p className="products-subtitle">
              Discover our flagship products designed to transform education and productivity.
            </p>
            <div className="header-shapes">
              <div className="shape shape-1"></div>
              <div className="shape shape-2"></div>
              <div className="shape shape-3"></div>
            </div>
          </div>
        </div>

        <div className="products-grid">
          {productsData.map((product, index) => (
            <div 
              className="product-card" 
              key={product.id}
              style={{ background: product.bgGradient }}
            >
              <div className="card-glow" style={{ background: product.gradient }}></div>
              <div className="card-stripe" style={{ background: product.gradient }}></div>
              
              <div className="card-icon-wrapper">
                <span className="card-icon">{product.icon}</span>
              </div>

              <div className="card-header">
                <div className="logo-wrapper" style={{ borderColor: product.id === 'saarthi' ? '#00D4FF' : '#00B4D8' }}>
                  <img src={product.logo} alt={`${product.name} logo`} className="product-logo" />
                </div>
              </div>
              
              <div className="card-body">
                <div className="card-title-group">
                  <h3 className="product-name">{product.name}</h3>
                  <span className="product-tagline" style={{ background: product.gradient }}>
                    {product.tagline}
                  </span>
                </div>
                <p className="product-short-desc">{product.shortDesc}</p>
                
                <div className="key-points">
                  {product.keyPoints.map((point, idx) => (
                    <div className="key-point" key={idx}>
                      <span className="point-icon" style={{ color: product.id === 'saarthi' ? '#00D4FF' : '#00B4D8' }}>
                        <CheckCircle size={12} />
                      </span>
                      <span className="point-text">{point}</span>
                    </div>
                  ))}
                </div>
                
                <button 
                  className="know-more-btn"
                  onClick={() => handleKnowMore(product.path)}
                  style={{ background: product.gradient }}
                >
                  <span>Know More</span>
                  <ChevronRight size={16} className="btn-icon" />
                </button>
              </div>

              <div className="card-number">{String(index + 1).padStart(2, '0')}</div>
              <div className="card-shine"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;