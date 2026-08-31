import React from 'react';
import './Services.css';
import servicesBg from '../assets/image/main3.png';
import customerImage from '../assets/image/about (2).png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faRocket, 
  faMobileAlt, 
  faGlobe, 
  faCloud, 
  faBrain, 
  faShieldAlt,
  faStar,
  faQuoteLeft,
  faGem,
  faFileWord,
  faHeart,
  faUsers,
  faCheckCircle,
  faArrowRight
} from '@fortawesome/free-solid-svg-icons';

const Services = () => {
  const servicesData = [
    {
      id: 1,
      icon: faRocket,
      title: 'Custom Software Development',
      description: 'We build bespoke software solutions tailored to your unique business needs. From web applications to enterprise systems, we deliver scalable, secure, and high-performance solutions.',
      gradient: 'linear-gradient(135deg, #00D4FF, #8B5CF6)',
      features: ['Agile Development', 'Scalable Architecture', 'Cloud-Native', 'API Integration']
    },
    {
      id: 2,
      icon: faMobileAlt,
      title: 'Mobile App Development',
      description: 'Create stunning native and cross-platform mobile applications that deliver exceptional user experiences. We build apps that engage users and drive business growth.',
      gradient: 'linear-gradient(135deg, #8B5CF6, #D946EF)',
      features: ['iOS & Android', 'React Native', 'Flutter', 'UI/UX Design']
    },
    {
      id: 3,
      icon: faGlobe,
      title: 'Web Development',
      description: 'Build powerful, responsive web applications using modern frameworks. We create fast, secure, and scalable web solutions that drive business success.',
      gradient: 'linear-gradient(135deg, #00B4D8, #00D4FF)',
      features: ['React.js', 'Next.js', 'Node.js', 'Progressive Web Apps']
    },
    {
      id: 4,
      icon: faCloud,
      title: 'Cloud Solutions',
      description: 'Leverage the power of cloud computing with our expert cloud architecture and migration services. We help you build, deploy, and manage applications on AWS, Azure, and Google Cloud.',
      gradient: 'linear-gradient(135deg, #00D4FF, #00B4D8)',
      features: ['AWS', 'Azure', 'Google Cloud', 'DevOps']
    },
    {
      id: 5,
      icon: faBrain,
      title: 'AI & Machine Learning',
      description: 'Transform your business with intelligent AI solutions. From predictive analytics to natural language processing, we build AI-powered applications that drive innovation.',
      gradient: 'linear-gradient(135deg, #D946EF, #8B5CF6)',
      features: ['NLP', 'Computer Vision', 'Predictive Analytics', 'Chatbots']
    },
    {
      id: 6,
      icon: faShieldAlt,
      title: 'Cybersecurity Services',
      description: 'Protect your digital assets with comprehensive security solutions. We provide security audits, penetration testing, and continuous monitoring to keep your systems secure.',
      gradient: 'linear-gradient(135deg, #00D4FF, #D946EF)',
      features: ['Security Audits', 'Penetration Testing', 'Compliance', 'Monitoring']
    }
  ];

  // Client Projects Data
  const clientProjects = [
    {
      id: 1,
      icon: faFileWord,
      title: 'Word Template Add-in',
      description: 'Enhance Word documents with reusable templates, automated formatting, and compliance-safe content blocks.',
      gradient: 'linear-gradient(135deg, #2B5797, #00D4FF)',
      features: [
        'One-click template insertion',
        'Automated heading/style rules',
        'Reusable sections and snippets',
        'Versioned template governance'
      ],
      link: '#'
    },
    {
      id: 2,
      icon: faHeart,
      title: 'Hurshbin - Online Therapy Facilitator',
      description: 'A comprehensive digital platform designed to facilitate online therapy sessions for children and adults. Streamlines therapist workflows with AI-assisted session management, progress tracking, and personalized treatment planning.',
      gradient: 'linear-gradient(135deg, #D946EF, #8B5CF6)',
      features: [
        'Child & Adult Therapy Support',
        'AI-Assisted Session Management',
        '360° Progress Tracking',
        'Telehealth, ABA Therapy & CBT',
        'HIPAA Compliant'
      ],
      link: 'https://www.hurshbin.com/',
      isExternal: true
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Shubham Chopra',
      role: 'Owner, Chopra Lighthouse',
      quote: 'Zoho Inventory is an awesome software. It\'s automation feature is really nice. Most of the daily operations can be managed with the use of different APIs.',
      highlight: 'Automations via API',
      image: customerImage,
      rating: 5
    },
    {
      id: 2,
      name: 'Priya Sharma',
      role: 'CEO, TechSolutions India',
      quote: 'The team delivered exceptional results. Their expertise in cloud solutions helped us scale our operations seamlessly. Highly recommended for any digital transformation project.',
      highlight: 'Cloud Migration Success',
      image: customerImage,
      rating: 5
    },
    {
      id: 3,
      name: 'Rajesh Kumar',
      role: 'CTO, EduTech Innovations',
      quote: 'Working with this team was a game-changer for our platform. The custom software they built has significantly improved our operational efficiency and user satisfaction.',
      highlight: 'Efficiency Boost',
      image: customerImage,
      rating: 5
    }
  ];

  return (
    <section className="services-section" id="services">
      <div className="services-container">
        {/* Header with Background Image - Less Overlay */}
        <div className="services-header" style={{ backgroundImage: `url(${servicesBg})` }}>
          <div className="header-overlay"></div>
          <div className="header-content-wrapper">
            <div className="header-content">
              <span className="services-badge">✦ Our Services</span>
              <h2 className="services-title">Transforming Ideas into Reality</h2>
              <p className="services-subtitle">
                We provide end-to-end technology solutions that help businesses innovate, scale, and succeed.
              </p>
            </div>
          </div>
          <div className="header-shapes">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
            <div className="shape shape-3"></div>
          </div>
        </div>

        {/* Services Grid with Animation */}
        <div className="services-grid">
          {servicesData.map((service, index) => (
            <div 
              className="service-card" 
              key={service.id}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="card-stripe" style={{ background: service.gradient }}></div>
              <div className="card-glow" style={{ background: service.gradient }}></div>
              <div className="service-icon-wrapper">
                <FontAwesomeIcon icon={service.icon} className="service-icon" />
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <div className="service-features">
                {service.features.map((feature, idx) => (
                  <span className="feature-tag" key={idx}>{feature}</span>
                ))}
              </div>
              <div className="service-number">{String(service.id).padStart(2, '0')}</div>
              <div className="card-hover-border" style={{ background: service.gradient }}></div>
            </div>
          ))}
        </div>

        <div className="clients-section">
          <div className="clients-header">
            <span className="clients-badge">✦ Our Clients</span>
            <h2 className="clients-title">Featured Projects</h2>
            <p className="clients-subtitle">
              Innovative solutions we've built for our clients
            </p>
          </div>

          <div className="clients-grid">
            {clientProjects.map((project, index) => (
              <div 
                className="client-card" 
                key={project.id}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="client-card-stripe" style={{ background: project.gradient }}></div>
                <div className="client-card-glow" style={{ background: project.gradient }}></div>
                
                <div className="client-card-header">
                  <div className="client-icon-wrapper">
                    <FontAwesomeIcon icon={project.icon} className="client-icon" />
                  </div>
                  <h3 className="client-title">{project.title}</h3>
                </div>
                
                <p className="client-description">{project.description}</p>
                
                <div className="client-features">
                  {project.features.map((feature, idx) => (
                    <div className="client-feature-item" key={idx}>
                      <FontAwesomeIcon icon={faCheckCircle} className="client-feature-check" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                
                <a 
                  href={project.link} 
                  className="client-link"
                  target={project.isExternal ? "_blank" : "_self"}
                  rel={project.isExternal ? "noopener noreferrer" : ""}
                >
                  <span>{project.isExternal ? 'Visit Website' : 'Learn More'}</span>
                  <FontAwesomeIcon icon={faArrowRight} className="client-link-icon" />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="testimonials-section">
          <div className="testimonials-header">
            <span className="testimonials-badge">✦ Testimonials</span>
            <h2 className="testimonials-title">What Our Customers Say</h2>
            <p className="testimonials-subtitle">
              Here's what a few of our customers have to say about us
            </p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div 
                className="testimonial-card" 
                key={testimonial.id}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="testimonial-header">
                  <div className="testimonial-image-wrapper">
                    <img src={testimonial.image} alt={testimonial.name} className="testimonial-image" />
                  </div>
                  <div className="testimonial-user-info">
                    <h4 className="testimonial-name">{testimonial.name}</h4>
                    <p className="testimonial-role">{testimonial.role}</p>
                    <div className="testimonial-rating">
                      {[...Array(5)].map((_, i) => (
                        <FontAwesomeIcon key={i} icon={faStar} className="star" />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="testimonial-quote">
                  <FontAwesomeIcon icon={faQuoteLeft} className="quote-icon" />
                  <p>{testimonial.quote}</p>
                </div>
                <div className="testimonial-highlight">
                  <FontAwesomeIcon icon={faGem} className="highlight-icon" />
                  <span className="highlight-text">{testimonial.highlight}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;