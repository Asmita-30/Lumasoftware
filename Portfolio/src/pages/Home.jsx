import { useEffect, useState } from "react";
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle, 
  Star, 
  Users, 
  Zap,
  Shield,
  Clock,
  TrendingUp,
  Award,
  Rocket,
  Heart,
  Globe,
  Code,
  Cpu,
  Brain,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Calendar,
  Lightbulb,
  Handshake,
  Target,
  Eye,
  Users as UsersIcon,
  BarChart,
  Cloud,
  Settings,
  Gift,
  Layers,
  Infinity,
  Compass
} from "lucide-react";
import "./Home.css";
import main1 from "../assets/image/main1.png";
import main2 from "../assets/image/main2.png";
import main3 from "../assets/image/main3.png";
import aboutImage from "../assets/image/about (2).png";
import teamBg from "../assets/image/Team.png";
import enjoyBg from "../assets/image/enjoy.png";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [main1, main2, main3];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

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

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const stats = [
    { number: "15+", label: "Years of Excellence", icon: <Award size={22} /> },
    { number: "500+", label: "Projects Delivered", icon: <Briefcase size={22} /> },
    { number: "98%", label: "Client Satisfaction", icon: <Heart size={22} /> },
  ];

  const services = [
    {
      icon: <Brain size={28} />,
      title: "AI & ML Solutions",
      description: "Custom AI models for predictive analytics, computer vision, and natural language processing.",
      color: "#00D4FF"
    },
    {
      icon: <Code size={28} />,
      title: "Software Development",
      description: "Full-stack applications with modern architectures and cloud-native deployment.",
      color: "#8B5CF6"
    },
    {
      icon: <Cloud size={28} />,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure design, migration, and optimization services.",
      color: "#D946EF"
    },
    {
      icon: <BarChart size={28} />,
      title: "Data Analytics",
      description: "Transform raw data into actionable insights with advanced analytics and visualization.",
      color: "#00B4D8"
    }
  ];

  const whyChoose = [
    {
      icon: <Award size={24} />,
      title: "15+ Years Experience",
      description: "Enterprise expertise from top global institutions."
    },
    {
      icon: <Briefcase size={24} />,
      title: "Enterprise Background",
      description: "Ex-JP Morgan, Deloitte, and Wells Fargo veterans."
    },
    {
      icon: <Brain size={24} />,
      title: "AI Expertise",
      description: "Deep learning, NLP, and computer vision specialists."
    },
    {
      icon: <Zap size={24} />,
      title: "Fast Delivery",
      description: "Agile development with rapid time-to-market."
    }
  ];

  const values = [
    {
      icon: <Lightbulb size={24} />,
      title: "Innovation First",
      description: "We constantly push boundaries and explore new technologies."
    },
    {
      icon: <Handshake size={24} />,
      title: "Client-Centric",
      description: "Your success is our success. We build lasting relationships."
    },
    {
      icon: <Target size={24} />,
      title: "Passion for Quality",
      description: "We take pride in every line of code and every pixel."
    },
    {
      icon: <Globe size={24} />,
      title: "Global Perspective",
      description: "We bring diverse perspectives and international experience."
    },
    {
      icon: <Zap size={24} />,
      title: "Agile Execution",
      description: "Speed and efficiency are at our core. We deliver faster."
    },
    {
      icon: <Shield size={24} />,
      title: "Trust & Integrity",
      description: "We operate with transparency and prioritize your interests."
    }
  ];

  const experiences = [
    {
      company: "Jatayu Healthcare Technology",
      role: "Product Head",
      period: "Jan 2025 - Sept 2025",
      color: "#00D4FF"
    },
    {
      company: "JP Morgan Chase",
      role: "AVP - Technology",
      period: "2017 - 2024",
      color: "#8B5CF6"
    },
    {
      company: "Deloitte Consulting",
      role: "Technology Consultant",
      period: "2015 - 2017",
      color: "#D946EF"
    },
    {
      company: "Intellect Design (Polaris)",
      role: "Implementation Engineer",
      period: "2014 - 2015",
      color: "#00B4D8"
    },
    {
      company: "Wells Fargo",
      role: "Senior Analyst",
      period: "2010 - 2014",
      color: "#00D4FF"
    }
  ];

  return (
    <div className="home">
      {/* ===== HERO CAROUSEL SECTION - Center Aligned ===== */}
      <section className="hero-section">
        <div className="hero-carousel">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`hero-slide ${currentSlide === index ? "active" : ""}`}
            >
              <img src={slide} alt={`Slide ${index + 1}`} className="hero-image" />
            </div>
          ))}
        </div>

        {/* Hero Text Box - Overlay on Image */}
        <div className="hero-text-box">
          <h1>
            <span className="gradient-text">AI & Software</span>
            <br />
            Solutions for Modern
            <br />
            Businesses
          </h1>

          <p>
            We build intelligent software and AI solutions across manufacturing,
            healthcare, finance, and enterprise domains. From deep learning to
            process optimization — we solve complex business challenges.
          </p>

          <div className="hero-buttons">
            <a href="/services" className="btn-primary">
              <span>Our Services</span>
              <ArrowRight size={18} className="btn-icon" />
            </a>
            <a href="/contact" className="btn-secondary">
              <span>Contact Us</span>
              <ChevronRight size={18} />
            </a>
          </div>
        </div>

        <div className="carousel-controls">
          <button className="carousel-btn prev" onClick={prevSlide}>
            <ChevronRight size={24} />
          </button>
          <button className="carousel-btn next" onClick={nextSlide}>
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="carousel-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`dot ${currentSlide === index ? "active" : ""}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>
      </section>

      <section className="values-section">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-tag">
              <Heart size={14} />
              Our Values
            </span>
            <h2>What Drives Us</h2>
            <p>Our core values shape everything we do.</p>
          </div>
          
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card enhanced animate-on-scroll">
                <div className="value-card-inner">
                  <div className="value-card-front">
                    <div className="value-icon">{value.icon}</div>
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                    <div className="value-card-shine"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="experience-section">
        <div className="experience-bg-overlay">
          <img src={teamBg} alt="Team Background" className="experience-bg-image" />
          <div className="experience-bg-gradient"></div>
        </div>
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-tag">
              <Briefcase size={14} />
              Team Experience
            </span>
            <h2>Enterprise Background</h2>
            <p>Our team brings extensive experience from leading global institutions.</p>
          </div>
          
          <div className="experience-grid">
            {experiences.map((exp, index) => (
              <div key={index} className="experience-card animate-on-scroll">
                <div className="experience-icon" style={{ color: exp.color }}>
                  <Briefcase size={20} />
                </div>
                <div className="experience-info">
                  <h4>{exp.company}</h4>
                  <p>{exp.role}</p>
                  <span>{exp.period}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="services-section">
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-tag">
              <Sparkles size={14} />
              Our Services
            </span>
            <h2>What We Offer</h2>
            <p>Comprehensive AI and software solutions for your business.</p>
          </div>
          
          <div className="services-grid enhanced">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="service-card enhanced animate-on-scroll"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="service-card-inner">
                  <div className="service-glow" style={{ background: `radial-gradient(circle at 30% 30%, ${service.color}33, transparent 70%)` }}></div>
                  <div className="service-icon" style={{ color: service.color }}>
                    {service.icon}
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="service-card-footer">
                    <a href="#" className="service-link">
                      Learn More <ChevronRight size={16} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="why-choose-section">
        <div className="why-choose-bg-overlay">
          <img src={enjoyBg} alt="Why Choose Us Background" className="why-choose-bg-image" />
          <div className="why-choose-bg-gradient"></div>
        </div>
        <div className="container">
          <div className="section-header animate-on-scroll">
            <span className="section-tag">
              <Shield size={14} />
              Why Choose Lume
            </span>
            <h2>Why Choose Us</h2>
            <p>What sets us apart in the AI and software landscape.</p>
          </div>
          
          <div className="why-choose-grid">
            {whyChoose.map((item, index) => (
              <div 
                key={index} 
                className="why-choose-card animate-on-scroll"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="why-choose-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}