import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Mic, 
  Sparkles, 
  CheckCircle,
  Brain,
  Users,
  Shield,
  Zap,
  Target,
  Star,
  Gem,
  Crown,
  Rocket,
  Clock,
  Calendar,
  List,
  CheckSquare,
  MessageSquare,
  Headphones,
  Database,
  Lock,
  Key,
  Fingerprint,
  Cloud,
  Server,
  Wifi,
  Smartphone,
  Tablet,
  Laptop,
  Monitor,
  Speaker,
  Volume2,
  Mic2,
  MicOff,
  Waves,
  Radio,
  Headset,
  Ear,
  Eye,
  EyeOff,
  User,
  UserPlus,
  UserCheck,
  UserMinus,
  Users as UsersIcon,
  Briefcase,
  CalendarDays,
  Clock as ClockIcon,
  AlarmClock,
  Bell,
  BellOff,
  VolumeX,
  Volume1,
  Volume,
  BarChart,
  TrendingUp,
  Activity,
  Heart,
  Stethoscope,
  Thermometer,
  Droplet,
  Wind,
  Sun,
  Moon,
  CloudRain,
  Snowflake,
  Leaf,
  TreePine,
  Mountain,
  Flame,
  Droplet as DropletIcon,
  Wind as WindIcon,
  Sun as SunIcon,
  Moon as MoonIcon,
  CloudRain as CloudRainIcon,
  Snowflake as SnowflakeIcon,
  Leaf as LeafIcon,
  TreePine as TreePineIcon,
  Mountain as MountainIcon,
  Flame as FlameIcon,
  X,
  Send,
  Mail,
  User as UserIcon,
  AlertCircle
} from 'lucide-react';
import './ProductDetail.css';
import './AilaVoice.css';
import ailaLogo from '../assets/image/Aila-Voice_logo.jpg.jpeg';
import productsBg from '../assets/image/main1.png';
import contentBg from '../assets/image/main2.png';

const AilaVoice = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const productData = {
    name: 'Aila-Voice',
    logo: ailaLogo,
    tagline: 'Stop Typing. Start Doing.',
    gradient: 'linear-gradient(135deg, #00B4D8, #D946EF)',
    overview: 'Most productivity apps force you to slow down. You have to open the app, find the right list, type out your thoughts, and set manual reminders. Aila changes everything. Driven by advanced natural language processing and local speech-to-text, Aila understands your context, organizes your chaos, and lets you manage your entire day hands-free.',
    modules: [
      { title: 'Voice-First Task Capture', desc: 'Just speak your mind. Aila instantly transforms your spoken words into structured, actionable to-do lists and organized notes in seconds.' },
      { title: 'Intelligent Processing', desc: 'Aila doesn\'t just dictate; it understands. It automatically extracts action items, identifies deadlines, and categorizes your thoughts.' },
      { title: 'Collaborative Workspaces', desc: 'Don\'t work alone. Create shared rooms, invite your team, and manage permissions to turn personal productivity into seamless team collaboration.' },
      { title: 'Privacy by Design', desc: 'We respect your data. With local, on-device transcription processing, your raw audio never leaves your phone.' }
    ],
    whyChoose: [
      'Hands-Free Productivity',
      'AI-Powered Organization',
      'Team Collaboration',
      'Privacy-First Architecture',
      'Real-Time Transcription'
    ]
  };

  const getModuleIcon = (title) => {
    if (title.includes('Voice') || title.includes('Task')) return <Mic size={24} />;
    if (title.includes('Intelligent') || title.includes('Processing')) return <Brain size={24} />;
    if (title.includes('Collaborative') || title.includes('Workspaces')) return <Users size={24} />;
    if (title.includes('Privacy')) return <Shield size={24} />;
    return <Sparkles size={24} />;
  };

  const getWhyChooseIcon = (item) => {
    if (item.includes('Hands-Free')) return <Mic size={18} />;
    if (item.includes('AI-Powered')) return <Brain size={18} />;
    if (item.includes('Team')) return <Users size={18} />;
    if (item.includes('Privacy')) return <Shield size={18} />;
    if (item.includes('Real-Time')) return <Zap size={18} />;
    return <CheckCircle size={18} />;
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = 'unset';
    setFormData({ name: '', email: '' });
    setSubmitStatus(null);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const subject = `Early Access Request - Aila-Voice`;
    const body = `
Name: ${formData.name}
Email: ${formData.email}

I'm interested in getting early access to Aila-Voice. Please keep me updated!

Best regards,
${formData.name}
    `;

    const mailtoLink = `mailto:ceo@lumesoftai.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    try {
      window.location.href = mailtoLink;
      
      setTimeout(() => {
        setSubmitStatus('success');
        setIsSubmitting(false);
        setTimeout(() => {
          handleCloseModal();
        }, 2000);
      }, 500);
    } catch (error) {
      setSubmitStatus('error');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="product-detail-page">
      <div className="detail-hero-section" style={{ backgroundImage: `url(${productsBg})` }}>
        <div className="hero-overlay"></div>
        <div className="hero-particles">
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
        </div>
        <div className="hero-content">
          <div className="detail-logo-wrapper">
            <img src={productData.logo} alt={productData.name} className="detail-logo" />
          </div>
          <h1 className="detail-title">{productData.name}</h1>
          <p className="detail-tagline">{productData.tagline}</p>
          <button 
            onClick={handleOpenModal}
            className="early-access-btn"
            style={{ background: productData.gradient }}
          >
            <span>Request Early Access</span>
            <Sparkles size={18} className="btn-icon" />
          </button>
          <div className="hero-shapes">
            <div className="hero-shape shape-1"></div>
            <div className="hero-shape shape-2"></div>
            <div className="hero-shape shape-3"></div>
          </div>
        </div>
        <div className="scroll-indicator">
          <span>Scroll</span>
          <div className="scroll-line"></div>
        </div>
      </div>

      <div className="detail-content-wrapper" style={{ backgroundImage: `url(${contentBg})` }}>
        <div className="content-bg-overlay"></div>
        <div className="content-floating-shapes">
          <div className="float-shape fs-1"></div>
          <div className="float-shape fs-2"></div>
          <div className="float-shape fs-3"></div>
        </div>
        <div className="detail-content">
          <div className="detail-section overview-section">
            <div className="section-header">
              <span className="section-number">01</span>
              <div className="section-title-wrapper">
                <h2>Overview</h2>
                <div className="section-line"></div>
              </div>
            </div>
            <div className="section-body">
              <p>{productData.overview}</p>
            </div>
          </div>

          <div className="detail-section modules-section">
            <div className="section-header">
              <span className="section-number">02</span>
              <div className="section-title-wrapper">
                <h2>Core Features</h2>
                <div className="section-line"></div>
              </div>
            </div>
            <div className="section-body">
              <div className="modules-grid-detail">
                {productData.modules.map((module, index) => (
                  <div className="module-card-detail blue-card" key={index} style={{ borderLeftColor: '#D946EF' }}>
                    <div className="module-icon">{getModuleIcon(module.title)}</div>
                    <div className="module-number">{String(index + 1).padStart(2, '0')}</div>
                    <h3>{module.title}</h3>
                    <p>{module.desc}</p>
                    <div className="module-hover-glow" style={{ background: 'rgba(217,70,239,0.1)' }}></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="detail-section why-section">
            <div className="section-header">
              <span className="section-number">03</span>
              <div className="section-title-wrapper">
                <h2>Why Choose {productData.name}?</h2>
                <div className="section-line"></div>
              </div>
            </div>
            <div className="section-body">
              <div className="why-grid-detail">
                {productData.whyChoose.map((item, index) => (
                  <div className="why-item-detail blue-card" key={index}>
                    <span className="check-icon" style={{ color: '#D946EF' }}>
                      {getWhyChooseIcon(item)}
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== EARLY ACCESS MODAL ===== */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={handleCloseModal}>
              <X size={24} />
            </button>
            
            <div className="modal-header">
              <div className="modal-icon-wrapper">
                <Sparkles size={32} className="modal-icon" />
              </div>
              <h2 className="modal-title">Request Early Access</h2>
              <p className="modal-subtitle">
                Be among the first to experience Aila-Voice. We'll keep you updated on the launch.
              </p>
            </div>

            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">
                  <UserIcon size={18} />
                  <span>Full Name</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Mail size={18} />
                  <span>Email Address</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email address"
                  required
                  className="form-input"
                />
              </div>

              {submitStatus === 'success' && (
                <div className="form-success">
                  <CheckCircle size={20} />
                  <span>Request sent! We'll be in touch soon.</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="form-error">
                  <AlertCircle size={20} />
                  <span>Something went wrong. Please try again.</span>
                </div>
              )}

              <button 
                type="submit" 
                className="submit-btn"
                disabled={isSubmitting}
                style={{ background: productData.gradient }}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Request Early Access</span>
                    <Send size={18} className="btn-icon" />
                  </>
                )}
              </button>

              <p className="form-footer">
                By submitting, you agree to receive updates about Aila-Voice.
                Your data will be handled with care.
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AilaVoice;