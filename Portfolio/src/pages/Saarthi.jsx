
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Zap, 
  Sparkles, 
  CheckCircle,
  BookOpen,
  Users,
  ShoppingCart,
  LayoutDashboard,
  Shield,
  MessageCircle,
  Headphones,
  Database,
  RefreshCw,
  Award,
  Star,
  Gem,
  Crown,
  Rocket,
  Target,
  Eye,
  Compass,
  Map,
  Layers,
  Grid,
  List,
  FileText,
  Calendar,
  Clock,
  User,
  Settings,
  BarChart,
  TrendingUp,
  Cloud,
  Lock,
  Mail,
  Phone,
  MapPin,
  Globe,
  Code,
  Cpu,
  Brain,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Home,
  Info,
  HelpCircle,
  AlertCircle,
  Check,
  Plus,
  Minus,
  Play,
  Pause,
  Search,
  Filter,
  Download,
  Upload,
  Share,
  Bookmark,
  Heart,
  ThumbsUp,
  MessageSquare,
  Send,
  Paperclip,
  Link,
  ExternalLink,
  MoreHorizontal,
  MoreVertical,
  Copy,
  Clipboard,
  Edit,
  Trash2,
  Save,
  Printer,
  Eye as EyeIcon,
  EyeOff,
  Lock as LockIcon,
  Unlock,
  Key,
  Fingerprint,
  UserPlus,
  UserMinus,
  UserCheck,
  UserX,
  Users as UsersIcon,
  Briefcase,
  CalendarDays,
  Clock as ClockIcon,
  AlarmClock,
  Bell,
  BellOff,
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  Camera,
  Image,
  Video,
  Music,
  Headphones as HeadphonesIcon,
  ZoomIn,
  ZoomOut,
  X as XIcon
} from 'lucide-react';
import './ProductDetail.css';
import saarthiLogo from '../assets/image/saarthi_logo.png';
import productsBg from '../assets/image/main1.png';
import contentBg from '../assets/image/main2.png';
import pamphletImage from '../assets/image/saarthi_ed_pamphlet_page-0001.jpg';

const Saarthi = () => {
  const navigate = useNavigate();
  const [isZoomed, setIsZoomed] = useState(false);

  const productData = {
    name: 'Saarthi ERP',
    logo: saarthiLogo,
    tagline: 'Empowering Educational & Coaching Excellence',
    gradient: 'linear-gradient(135deg, #00D4FF, #8B5CF6)',
    websiteUrl: 'https://saarthierp.lumesoftai.in/',
    overview: 'Saarthi is a comprehensive, multi-tenant ERP solution that bridges the gap between administrative efficiency and academic excellence. Built on a modern technology stack, it offers a seamless Progressive Web App (PWA) experience, ensuring that center heads, teachers, and students have access to critical tools anytime, anywhere.',
    modules: [
      { title: 'Comprehensive Academic Management', desc: 'Classroom & curriculum control, smart attendance, progress tracking, and teacher mapping.' },
      { title: 'Advanced Administration & HR', desc: 'Staff lifecycle management, role-based access control, and complete profile management.' },
      { title: 'Integrated E-Commerce & Subscriptions', desc: 'Digital storefront, subscription management, and automated financials with instant invoicing.' },
      { title: 'Master Command Center', desc: 'Global dashboard, tenant provisioning, and feature flags for complete control.' }
    ],
    whyChoose: [
      'Modern & Responsive (PWA)',
      'Data Security First',
      'Automated Communication',
      'Dedicated Support',
      'Scalable Multi-Tenant Architecture'
    ]
  };

  // Map module titles to icons
  const getModuleIcon = (title) => {
    if (title.includes('Academic')) return <BookOpen size={24} />;
    if (title.includes('Administration') || title.includes('HR')) return <Users size={24} />;
    if (title.includes('E-Commerce') || title.includes('Subscriptions')) return <ShoppingCart size={24} />;
    if (title.includes('Command Center')) return <LayoutDashboard size={24} />;
    return <Sparkles size={24} />;
  };

  // Map why choose items to icons
  const getWhyChooseIcon = (item) => {
    if (item.includes('Modern') || item.includes('Responsive')) return <Rocket size={18} />;
    if (item.includes('Security')) return <Shield size={18} />;
    if (item.includes('Communication')) return <MessageCircle size={18} />;
    if (item.includes('Support')) return <Headphones size={18} />;
    if (item.includes('Scalable') || item.includes('Multi-Tenant')) return <Database size={18} />;
    return <CheckCircle size={18} />;
  };

  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
    if (!isZoomed) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  };

  return (
    <div className="product-detail-page">
      {/* Hero Section with Background */}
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
          <a 
            href={productData.websiteUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="visit-website-btn"
            style={{ background: productData.gradient }}
          >
            <span>Visit Website</span>
            <ExternalLink size={18} className="btn-icon" />
          </a>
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

      {/* Content Section with Background */}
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
                <h2>Core Modules</h2>
                <div className="section-line"></div>
              </div>
            </div>
            <div className="section-body">
              <div className="modules-grid-detail">
                {productData.modules.map((module, index) => (
                  <div className="module-card-detail blue-card" key={index} style={{ borderLeftColor: '#00D4FF' }}>
                    <div className="module-icon">{getModuleIcon(module.title)}</div>
                    <div className="module-number">{String(index + 1).padStart(2, '0')}</div>
                    <h3>{module.title}</h3>
                    <p>{module.desc}</p>
                    <div className="module-hover-glow" style={{ background: 'rgba(0,212,255,0.1)' }}></div>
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
                    <span className="check-icon" style={{ color: '#00D4FF' }}>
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

     
<div className="pamphlet-section">
  <div className="pamphlet-container">
    <div className="pamphlet-wrapper" onClick={toggleZoom}>
      <img 
        src={pamphletImage} 
        alt="Saarthi ERP Pamphlet" 
        className="pamphlet-image"
      />
      <div className="pamphlet-overlay">
        <ZoomIn size={32} className="zoom-icon" />
        <span>Click to Zoom</span>
      </div>
      <div className="mobile-zoom-hint">
        <ZoomIn size={16} />
        Tap to Zoom
      </div>
    </div>
  </div>
</div>

      {/* ===== ZOOM MODAL ===== */}
      {isZoomed && (
        <div className="zoom-modal" onClick={toggleZoom}>
          <button className="zoom-close-btn" onClick={toggleZoom}>
            <XIcon size={32} />
          </button>
          <div className="zoom-modal-content" onClick={(e) => e.stopPropagation()}>
            <img 
              src={pamphletImage} 
              alt="Saarthi ERP Pamphlet - Zoomed" 
              className="zoom-modal-image"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Saarthi;