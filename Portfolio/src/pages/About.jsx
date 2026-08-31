import React, { useEffect } from 'react';
import { 
  Star, 
  Quote, 
  Award, 
  Users, 
  Rocket, 
  Target, 
  ChevronRight,
  Briefcase,
  Calendar,
  Mail,
  Phone,
  MapPin,
  CheckCircle,
  Sparkles,
  Heart,
  Shield,
  Zap,
  Globe,
  Lightbulb,
  Handshake
} from 'lucide-react';
import './About.css';
import visionImage from '../assets/image/vision6.jpeg';
import missionImage from '../assets/image/mission6.jpeg';
import teamBg from '../assets/image/Team.png';
import ceoImage from '../assets/image/ceophoto.jpeg';

const About = () => {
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

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CTO, TechVision Inc.",
      content: "Lume transformed our entire technology stack. Their AI solutions have increased our efficiency by 300%. The team's expertise is unmatched.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      name: "Michael Chen",
      role: "Director of Engineering, DataFlow Corp",
      content: "Working with Lume was a game-changer for our product development. They delivered beyond our expectations with their custom software solutions.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      name: "Emily Rodriguez",
      role: "VP of Operations, HealthPlus",
      content: "The AI-driven solutions Lume built for our healthcare platform have revolutionized patient care. Their deep understanding of the healthcare domain is impressive.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/68.jpg"
    }
  ];

  const stats = [
    { number: "500+", label: "Projects Delivered", icon: <Briefcase size={24} /> },
    { number: "98%", label: "Client Satisfaction", icon: <Star size={24} /> },
    { number: "15+", label: "Years Experience", icon: <Calendar size={24} /> },
    { number: "25+", label: "Global Reach", icon: <Users size={24} /> }
  ];

  const renderStars = (count) => {
    return Array.from({ length: count }).map((_, i) => (
      <Star key={i} size={16} fill="#F59E0B" stroke="#F59E0B" />
    ));
  };

  return (
    <section className="about-section" id="about">
      {/* Hero Header with Background Image */}
      <div className="about-hero">
        <div className="about-hero-bg">
          <img src={teamBg} alt="Team Background" className="about-hero-image" />
          <div className="about-hero-overlay"></div>
        </div>
        <div className="about-hero-content">
          <div className="about-hero-inner">
            <span className="hero-badge">
              <Award size={16} />
              About Our Company
            </span>
            <h1 className="hero-title">Architects of Progress</h1>
            <p className="hero-tagline">
              Turning complex friction into streamlined digital experiences.
            </p>
          </div>
        </div>
      </div>

      <div className="about-container">
        {/* Stats Section - Now below the hero */}
        {/* <div className="about-stats animate-on-scroll">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div> */}

        {/* Vision block - image left, info right */}
        <div className="about-block vision-block animate-on-scroll">
          <div className="about-image-wrapper">
            <img src={visionImage} alt="Our Vision" className="about-image" />
            <div className="image-glow"></div>
          </div>
          <div className="about-content">
            <span className="block-tag">Our Vision</span>
            <h3>Redefining Business &amp; Technology Synergy</h3>
            <p>
              To redefine how businesses leverage technology by creating a frictionless synergy 
              between bespoke engineering services and out-of-the-box product innovation. 
              We aim to be the architects of progress, turning complex industry friction into 
              streamlined, intuitive digital experiences.
            </p>
            <div className="vision-points">
              <div className="vision-point">
                <Rocket size={18} />
                <span>Innovation First Approach</span>
              </div>
              <div className="vision-point">
                <Target size={18} />
                <span>Frictionless Digital Experiences</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mission block - image right, info left */}
        <div className="about-block mission-block animate-on-scroll">
          <div className="about-content">
            <span className="block-tag">Our Mission</span>
            <h3>Accelerating Client Success</h3>
            <p>
              Our mission is to accelerate our clients' success by providing both the blueprint 
              and the building blocks for their digital journey. Drawing upon decades of collective 
              industry leadership, we deliver custom-engineered service solutions alongside our 
              proprietary software products.
            </p>
            <p className="mission-highlight">
              We commit to rigorous engineering standards, transparent partnerships, and 
              relentless innovation, ensuring every system we touch is built for maximum 
              impact and sustained performance.
            </p>
          </div>
          <div className="about-image-wrapper">
            <img src={missionImage} alt="Our Mission" className="about-image" />
            <div className="image-glow"></div>
          </div>
        </div>

        {/* CEO Section - Updated */}
        <div className="ceo-section animate-on-scroll">
          <div className="ceo-wrapper">
            <div className="ceo-image-wrapper">
              <img src={ceoImage} alt="Aditi Bariar - CEO" className="ceo-image" />
              <div className="ceo-badge">
                <Award size={20} />
                <span>CEO & Founder</span>
              </div>
            </div>
            <div className="ceo-content">
              <span className="block-tag">Leadership</span>
              <h3>Meet Our CEO</h3>
              <h4>Aditi Bariar</h4>
              <p className="ceo-bio">
                A seasoned business leader with experience at JPMorgan Chase, Deloitte, and Wells Fargo. 
                She brings expertise in business strategy, financial services, and organizational leadership. 
                As CEO, she drives innovation, growth, and client success while leading the company's vision 
                for technology-driven solutions.
              </p>
              <div className="ceo-highlights">
                <div className="ceo-highlight">
                  <Briefcase size={18} />
                  <span>Ex-JP Morgan · Deloitte · Wells Fargo</span>
                </div>
                <div className="ceo-highlight">
                  <Award size={18} />
                  <span>Business Strategy & Leadership Expert</span>
                </div>
                <div className="ceo-highlight">
                  <Rocket size={18} />
                  <span>Driving Innovation & Growth</span>
                </div>
              </div>
              <div className="ceo-contact">
                <a href="mailto:ceo@lumesoft.in" className="ceo-contact-item">
                  <Mail size={16} />
                  <span>ceo@lumesoft.in</span>
                </a>
                <a href="tel:+919892147767" className="ceo-contact-item">
                  <Phone size={16} />
                  <span>+91 98921 47767</span>
                </a>
                <a 
                  href="https://www.linkedin.com/in/aditi-bariar/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="ceo-contact-item linkedin-btn"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  <span>Connect on LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        
      </div>
    </section>
  );
};

export default About;