import { useEffect, useRef, useState } from 'react';
import { portfolioData } from './data';
import './index.css';
import { motion, AnimatePresence } from 'framer-motion';
import Splash from './Splash';
import TerminalHero from './TerminalHero';

function Reveal({ children, delay = 0, className = '', direction = 'up', id }) {
  const initialVariants = {
    up: { opacity: 0, y: 40, x: 0 },
    right: { opacity: 0, y: 0, x: 60 },
    left: { opacity: 0, y: 0, x: -60 }
  };

  return (
    <motion.div
      id={id}
      className={className}
      initial={initialVariants[direction]}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 1.4, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [emailMessage, setEmailMessage] = useState('');
  
  // State for Tech Stack Clickable Popup
  const [selectedTech, setSelectedTech] = useState(null);

  // State for Experience & Education Hub (Filter Tab & Detailed Modal)
  const [expFilter, setExpFilter] = useState('all'); // 'all', 'experience', 'education'
  const [selectedExpItem, setSelectedExpItem] = useState(null);

  const cursorDotRef = useRef(null);
  const cursorOutlineRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const posX = e.clientX;
      const posY = e.clientY;

      if (cursorDotRef.current && cursorOutlineRef.current) {
        cursorDotRef.current.style.left = `${posX}px`;
        cursorDotRef.current.style.top = `${posY}px`;

        cursorOutlineRef.current.animate(
          { left: `${posX}px`, top: `${posY}px` },
          { duration: 500, fill: 'forwards' }
        );
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.location.hash) {
      window.history.replaceState('', document.title, window.location.pathname);
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = showSplash || showModal || selectedTech || selectedExpItem ? 'hidden' : 'auto';
  }, [showSplash, showModal, selectedTech, selectedExpItem]);

  const handleSendEmail = (e) => {
    e.preventDefault();
    window.location.href = `mailto:${portfolioData.email}?subject=Project Inquiry from Portfolio&body=${encodeURIComponent(emailMessage)}`;
  };

  const techCategories = [
    { title: "Frontend", techs: ["React", "HTML5", "CSS3", "JavaScript", "Tailwind CSS"] },
    { title: "Backend", techs: ["Java", "Spring Boot", "Node.js", "PHP", ".NET 8"] },
    { title: "Database & Mobile", techs: ["MySQL", "MongoDB", "Firebase", "Flutter"] },
    { title: "QA & Tools", techs: ["Selenium", "Jest", "CI/CD", "Git", "Figma", "VS Code"] }
  ];

  const featuredProjects = [
    { title: "Smart Waste Management", desc: "Cross-platform mobile app and real-time admin dashboard with secure Cloud Firestore synchronization.", tech: ["Flutter", "Firebase", "Dart"], github: "https://github.com/yourusername/smart-waste", img: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=600&auto=format&fit=crop" },
    { title: "EduPanel SMS", desc: "Secure administrative portal executing full CRUD functionality with optimized backend database latency.", tech: ["PHP", "MySQL", "JavaScript"], github: "https://github.com/yourusername/edupanel", img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop" },
    { title: "My Diary Pro", desc: "Responsive web app for personal journaling with extensive API and component testing across the MERN architecture.", tech: ["React.js", "Node.js", "MongoDB"], github: "https://github.com/yourusername/my-diary-pro", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop" },
    { title: "BoardingRooms", desc: "Boarding House Management System featuring a highly visual responsive interface using Glassmorphism.", tech: ["PHP", "MySQL", "JavaScript", "CSS"], github: "https://github.com/yourusername/boardingrooms", img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=600&auto=format&fit=crop" },
    { title: "Java Enterprise SMS", desc: "MVC-based university management system using Java EE and JDBC Prepared Statements, ensuring data integrity.", tech: ["Java EE", "MySQL", "Maven", "Bootstrap"], github: "https://github.com/yourusername/java-sms", img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600&auto=format&fit=crop" },
    { title: "Taste of Ceylon", desc: "A responsive and interactive web interface focused on high visual quality and cross-browser compatibility.", tech: ["PHP", "HTML", "CSS"], github: "https://github.com/yourusername/taste-of-ceylon", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop" }
  ];

  // Comprehensive data list for Experience and Education items with detailed descriptions
  const experienceData = [
    {
      id: "exp-1",
      type: "experience",
      role: "Full Stack Developer",
      organization: "Department of Agrarian Development",
      date: "Jun 2026 — Present",
      logo: "image.png",
      description: "Working as a core Full Stack Developer building scalable internal web portals, managing database architectures, optimizing RESTful APIs, and collaborating with cross-functional teams to digitize public sector workflows."
    },
    {
      id: "edu-1",
      type: "education",
      role: "Software Engineering, B.Sc. (Hons)",
      organization: "NSBM Green University",
      date: "3rd Year Student",
      logo: "NSBM-LOGO.png",
      description: "Pursuing a comprehensive Bachelor of Science degree in Software Engineering. Focused on advanced data structures, software quality assurance, mobile app engineering with Flutter, and robust backend architectures."
    },
    {
      id: "edu-2",
      type: "education",
      role: "Master Programme",
      organization: "Developer Stack",
      date: "2025 April — Present",
      logo: "logo 2.png",
      description: "Advanced immersive technical master program focusing on modern full-stack developer stacks, enterprise web deployment pipelines, state management, and production-grade software engineering best practices."
    },
    {
      id: "edu-3",
      type: "education",
      role: "Information Technology Diploma",
      organization: "IMBS Green Campus",
      date: "2025 May — 2026 June",
      logo: "images (1).jpg",
      description: "Successfully completed professional foundational diploma in Information Technology covering core programming principles, database management systems, networking concepts, and systems analysis."
    },
    {
      id: "edu-4",
      type: "education",
      role: "English Certificate",
      organization: "Rajarata University Sri Lanka",
      date: "2023 Jan — 2024 Jan",
      logo: "images r.png",
      description: "Completed specialized English language proficiency coursework enhancing professional communication, technical documentation writing, and cross-cultural collaboration capabilities."
    }
  ];

  const filteredExperience = experienceData.filter(item => {
    if (expFilter === 'all') return true;
    return item.type === expFilter;
  });

  const getProjectCountForTech = (techName) => {
    return featuredProjects.filter(p => 
      p.tech.some(t => t.toLowerCase().includes(techName.toLowerCase()))
    ).length;
  };

  const getProficiencyScore = (techName) => {
    const scores = {
      "React": 92, "HTML5": 95, "CSS3": 95, "JavaScript": 90, "Tailwind CSS": 88,
      "Java": 88, "Spring Boot": 85, "Node.js": 86, "PHP": 90, ".NET 8": 80,
      "MySQL": 92, "MongoDB": 85, "Firebase": 90, "Flutter": 90,
      "Selenium": 82, "Jest": 80, "CI/CD": 78, "Git": 94, "Figma": 88, "VS Code": 96
    };
    return scores[techName] || 85;
  };

  return (
    <>
      <AnimatePresence>
        {showSplash && <Splash onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      <div ref={cursorDotRef} className="cursor-dot"></div>
      <div ref={cursorOutlineRef} className="cursor-outline"></div>

      <nav className="framer-nav">
        <div className="brand">himaya<span>.dev</span></div>
        
        <div className="nav-center-links">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#tech">Tech Stack</a>
          <a href="#projects">Projects</a>
        </div>

        <button onClick={() => setShowModal(true)} className="glow-btn nav-button-size">
          Get In Touch
        </button>
      </nav>

      <main className="bento-container">
        <div className="bento-grid">

          {/* Card 1: Typographic Hero */}
          <Reveal id="about" className="bento-card hero-card col-span-2">
            <div className="section-label">KNOW ABOUT ME</div>
            
            <h1 className="hero-title">
              Software Engineering Undergraduate and a little bit of <span className="italic-accent">everything</span>
            </h1>

            <div className="hero-paragraphs">
              <p>
                I'm Himaya Sandamini, a proactive Software Engineering undergraduate passionate about creating dynamic web and mobile experiences. From frontend to backend, I thrive on solving complex problems with clean, efficient code. My expertise spans React, Spring Boot, Flutter, and Node.js, and I'm always eager to learn more.
              </p>
              <p>
                When I'm not immersed in work, I'm focusing on ensuring software reliability through robust automated testing and quality metrics. Life's about balance, and I love embracing every part of it.
              </p>
            </div>

            <div className="hero-bottom-row">
              <div className="social-icons-group">
                <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
                <a href={portfolioData.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                </a>
                <a href="https://facebook.com/yourprofile" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
                <a href="https://instagram.com/yourprofile" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
              </div>
              
              <a href="/Himaya_CV.pdf" download="Himaya_CV.pdf" className="glow-btn proper-cv-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '8px'}}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                Download CV
              </a>
            </div>
            
            <div style={{marginTop: '40px'}}>
              <TerminalHero />
            </div>
          </Reveal>

          {/* Card 2: Profile */}
          <Reveal className="bento-card modern-profile-card" delay={0.1}>
            <div className="profile-img-container">
              <img src="profile 5c.png" alt="Himaya" />
            </div>
            <h2 className="profile-name">Himaya Sandamini</h2>
            <div className="profile-stats-row">
              <div className="stat-item"><h2>+3</h2><p>YEARS OF<br />STUDY</p></div>
              <div className="stat-item"><h2>+12</h2><p>STUDENT<br />PROJECTS</p></div>
              <div className="stat-item"><h2>+4</h2><p>CORE TECH<br />STACKS</p></div>
            </div>
          </Reveal>

          {/* Card 3: Experience & Education Hub with Animated Background & Filter Tabs */}
          <Reveal id="experience" className="bento-card experience-card col-span-3 interactive-exp-card" delay={0.15}>
            {/* Animated Background Glowing Blobs */}
            <div className="exp-blob exp-blob-1"></div>
            <div className="exp-blob exp-blob-2"></div>

            <div className="exp-header-row relative z-10">
              <div className="section-label mb-0">~/experience & education --hub</div>
              
              {/* Filter Tabs */}
              <div className="exp-filter-tabs">
                <button 
                  className={`exp-tab-btn ${expFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setExpFilter('all')}
                >
                  All
                </button>
                <button 
                  className={`exp-tab-btn ${expFilter === 'experience' ? 'active' : ''}`}
                  onClick={() => setExpFilter('experience')}
                >
                  Experience
                </button>
                <button 
                  className={`exp-tab-btn ${expFilter === 'education' ? 'active' : ''}`}
                  onClick={() => setExpFilter('education')}
                >
                  Education
                </button>
              </div>
            </div>

            <div className="experience-timeline relative z-10">
              {filteredExperience.map((item) => (
                <motion.div 
                  key={item.id} 
                  className="experience-item clickable-exp-item"
                  onClick={() => setSelectedExpItem(item)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  layout
                >
                  <div className="logo-container">
                    <img src={item.logo} alt={item.organization} className="large-company-logo animated-logo" />
                  </div>
                  <div className="experience-content">
                    <h4 className="role-title">{item.role}</h4>
                    <p className="company-name">{item.organization}</p>
                    <span className="exp-date">{item.date}</span>
                    <span className="click-hint-text">Click for details →</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </Reveal>

          {/* Card 4: Tech Stack */}
          <Reveal id="tech" className="bento-card stack-card col-span-3 futuristic-stack" delay={0.2} direction="right">
            <div className="tech-blob blob-purple"></div>
            <div className="tech-blob blob-pink"></div>

            <div className="section-label relative z-10">~/tech-stack --all (Click any tech to inspect)</div>

            <div className="marquee-wrapper">
              <div className="marquee-content">
                <span>React</span><span className="dot">•</span>
                <span>Spring Boot</span><span className="dot">•</span>
                <span>Flutter</span><span className="dot">•</span>
                <span>Java</span><span className="dot">•</span>
                <span>Node.js</span><span className="dot">•</span>
                <span>Selenium</span><span className="dot">•</span>
                <span>MongoDB</span><span className="dot">•</span>
                <span>React</span><span className="dot">•</span>
                <span>Spring Boot</span><span className="dot">•</span>
                <span>Flutter</span><span className="dot">•</span>
                <span>Java</span><span className="dot">•</span>
                <span>Node.js</span><span className="dot">•</span>
                <span>Selenium</span><span className="dot">•</span>
                <span>MongoDB</span><span className="dot">•</span>
              </div>
            </div>

            <div className="tech-categories-grid relative z-10">
              {techCategories.map((category, index) => (
                <div key={category.title} className="tech-category-column">
                  <h4 className="tech-category-title">{category.title}</h4>
                  <div className="tech-cards-container">
                    {category.techs.map((tech, i) => (
                      <motion.div
                        key={tech}
                        className="tech-3d-card"
                        onClick={() => setSelectedTech(tech)}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 * i + (index * 0.1), duration: 0.4 }}
                      >
                        <span className="tech-card-text">{tech}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          
          {/* Card 5: Projects Section */}
          <Reveal id="projects" className="bento-card col-span-3" delay={0.2} direction="up">
            <div className="section-label">~/projects --featured</div>
            
            <div className="projects-grid">
              {featuredProjects.map((proj) => (
                <div key={proj.title} className="modern-project-card">
                  <div className="proj-image-wrapper">
                    <img src={proj.img} alt={proj.title} />
                    <div className="proj-overlay">
                      <a href={proj.github} target="_blank" rel="noopener noreferrer" className="glow-btn overlay-btn">
                        View Code ↗
                      </a>
                    </div>
                  </div>

                  <div className="proj-content">
                    <h4 className="proj-title">{proj.title}</h4>
                    <p className="proj-desc">{proj.desc}</p>
                    <div className="proj-tags">
                      {proj.tech.map(t => (
                        <span key={t} className="proj-tag">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Card 6: Contact / Let's Work Together Section with Server Widget */}
          <Reveal id="contact" className="bento-card col-span-3 contact-footer-card" delay={0.25} direction="up">
            <div className="contact-content-wrapper">
              <div className="contact-header-group">
                <span className="contact-subtitle">Contact.</span>
                <h2 className="contact-main-title">LET'S WORK<br />TOGETHER</h2>
              </div>
              
              <div className="contact-widget-wrapper">
                <svg
                  id="svg-global"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 94 136"
                  height="100"
                  width="70"
                >
                  <path
                    stroke="#4B22B5"
                    d="M87.3629 108.433L49.1073 85.3765C47.846 84.6163 45.8009 84.6163 44.5395 85.3765L6.28392 108.433C5.02255 109.194 5.02255 110.426 6.28392 111.187L44.5395 134.243C45.8009 135.004 47.846 135.004 49.1073 134.243L87.3629 111.187C88.6243 110.426 88.6243 109.194 87.3629 108.433Z"
                    id="line-v1"
                  ></path>
                  <path
                    stroke="#5728CC"
                    d="M91.0928 95.699L49.2899 70.5042C47.9116 69.6734 45.6769 69.6734 44.2986 70.5042L2.49568 95.699C1.11735 96.5298 1.11735 97.8767 2.49568 98.7074L44.2986 123.902C45.6769 124.733 47.9116 124.733 49.2899 123.902L91.0928 98.7074C92.4712 97.8767 92.4712 96.5298 91.0928 95.699Z"
                    id="line-v2"
                  ></path>
                  <g id="node-server">
                    <path
                      fill="url(#paint0_linear_204_217)"
                      d="M2.48637 72.0059L43.8699 96.9428C45.742 98.0709 48.281 97.8084 50.9284 96.2133L91.4607 71.7833C92.1444 71.2621 92.4197 70.9139 92.5421 70.1257V86.1368C92.5421 86.9686 92.0025 87.9681 91.3123 88.3825C84.502 92.4724 51.6503 112.204 50.0363 113.215C48.2352 114.343 45.3534 114.343 43.5523 113.215C41.9261 112.197 8.55699 91.8662 2.08967 87.926C1.39197 87.5011 1.00946 86.5986 1.00946 85.4058V70.1257C1.11219 70.9289 1.49685 71.3298 2.48637 72.0059Z"
                    ></path>
                    <path
                      stroke="url(#paint2_linear_204_217)"
                      fill="url(#paint1_linear_204_217)"
                      d="M91.0928 68.7324L49.2899 43.5375C47.9116 42.7068 45.6769 42.7068 44.2986 43.5375L2.49568 68.7324C1.11735 69.5631 1.11735 70.91 2.49568 71.7407L44.2986 96.9356C45.6769 97.7663 47.9116 97.7663 49.2899 96.9356L91.0928 71.7407C92.4712 70.91 92.4712 69.5631 91.0928 68.7324Z"
                    ></path>
                  </g>
                  <g id="particles">
                    <path fill="url(#paint3_linear_204_217)" d="M43.5482 32.558C44.5429 32.558 45.3493 31.7162 45.3493 30.6778C45.3493 29.6394 44.5429 28.7976 43.5482 28.7976C42.5535 28.7976 41.7471 29.6394 41.7471 30.6778C41.7471 31.7162 42.5535 32.558 43.5482 32.558Z" className="particle p1"></path>
                    <path fill="url(#paint4_linear_204_217)" d="M50.0323 48.3519C51.027 48.3519 51.8334 47.5101 51.8334 46.4717C51.8334 45.4333 51.027 44.5915 50.0323 44.5915C49.0375 44.5915 48.2311 45.4333 48.2311 46.4717C48.2311 47.5101 49.0375 48.3519 50.0323 48.3519Z" className="particle p2"></path>
                  </g>
                  <defs>
                    <linearGradient gradientUnits="userSpaceOnUse" y2="92.0933" x2="92.5421" y1="92.0933" x1="1.00946" id="paint0_linear_204_217"><stop stopColor="#5727CC"></stop><stop stopColor="#4354BF" offset="1"></stop></linearGradient>
                    <linearGradient gradientUnits="userSpaceOnUse" y2="91.1638" x2="6.72169" y1="70" x2="92.5" id="paint1_linear_204_217"><stop stopColor="#4559C4"></stop><stop stopColor="#332C94" offset="0.29"></stop><stop stopColor="#5727CB" offset="1"></stop></linearGradient>
                    <linearGradient gradientUnits="userSpaceOnUse" y2="85.0762" x2="3.55544" y1="70" x2="92.5" id="paint2_linear_204_217"><stop stopColor="#91DDFB"></stop><stop stopColor="#8841D5" offset="1"></stop></linearGradient>
                    <linearGradient gradientUnits="userSpaceOnUse" y2="32.558" x2="43.5482" y1="28.7976" x1="43.5482" id="paint3_linear_204_217"><stop stopColor="#5927CE"></stop><stop stopColor="#91DDFB" offset="1"></stop></linearGradient>
                    <linearGradient gradientUnits="userSpaceOnUse" y2="48.3519" x2="50.0323" y1="44.5915" x1="50.0323" id="paint4_linear_204_217"><stop stopColor="#5927CE"></stop><stop stopColor="#91DDFB" offset="1"></stop></linearGradient>
                  </defs>
                </svg>

                <button onClick={() => setShowModal(true)} className="animated-get-in-touch-btn">
                  <span>Get In Touch</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>
              </div>
            </div>

            <div className="contact-footer-divider"></div>

            <div className="contact-footer-bottom">
              <div className="contact-social-links">
                <a href={portfolioData.github} target="_blank" rel="noopener noreferrer">Github</a>
                <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="https://facebook.com/yourprofile" target="_blank" rel="noopener noreferrer">Facebook</a>
                <a href="https://instagram.com/yourprofile" target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href={`mailto:${portfolioData.email}`}>Email</a>
              </div>
              
              <p className="made-with-text">
                Made With 🤍 by <span className="author-name">Himaya Sandamini</span>
              </p>
            </div>
          </Reveal>

        </div>
      </main>

      {/* Experience & Education Detail Modal Popup */}
      <AnimatePresence>
        {selectedExpItem && (
          <div className="modal-backdrop" onClick={() => setSelectedExpItem(null)}>
            <motion.div 
              className="tech-stat-modal exp-detail-modal"
              initial={{ opacity: 0, scale: 0.85, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 15 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close-btn tech-modal-close" onClick={() => setSelectedExpItem(null)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>

              <div className="exp-modal-top">
                <img src={selectedExpItem.logo} alt={selectedExpItem.organization} className="exp-modal-logo" />
                <div>
                  <span className="tech-modal-tag">{selectedExpItem.type.toUpperCase()}</span>
                  <h3>{selectedExpItem.role}</h3>
                  <p className="exp-modal-org">{selectedExpItem.organization}</p>
                </div>
              </div>

              <div className="exp-modal-body">
                <div className="exp-modal-date-badge">
                  <span>📅 {selectedExpItem.date}</span>
                </div>
                <p className="exp-modal-desc">{selectedExpItem.description}</p>
              </div>

              <div className="tech-modal-footer">
                <p>Verified Portfolio Record</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Card: GitHub Activity & Stats */}
          <Reveal className="bento-card col-span-3 github-stats-card" delay={0.22} direction="up">
            <div className="section-label">~/github --activity-log</div>
            <div className="github-content-grid">
              {/* GitHub Stats Summary */}
              <div className="github-stat-box-container">
                <img 
                  src="https://github-readme-stats.vercel.app/api?username=yourusername&show_icons=true&theme=tokyonight&hide_border=true&bg_color=1a1a1a&text_color=f3f4f6&icon_color=d9b0ff" 
                  alt="Himaya's GitHub Stats" 
                  className="github-img-responsive"
                />
              </div>
              {/* GitHub Contribution Streak / Graph */}
              <div className="github-streak-container">
                <img 
                  src="https://github-readme-streak-stats.herokuapp.com?user=yourusername&theme=tokyonight&hide_border=true&background=1a1a1a&side_text_color=f3f4f6&ring=d9b0ff&fire=ff1b6b&currStreakNum=f3f4f6" 
                  alt="GitHub Streak" 
                  className="github-img-responsive"
                />
              </div>
            </div>
          </Reveal>

      {/* Tech Stack Modal Popup */}
      <AnimatePresence>
        {selectedTech && (
          <div className="modal-backdrop" onClick={() => setSelectedTech(null)}>
            <motion.div 
              className="tech-stat-modal"
              initial={{ opacity: 0, scale: 0.85, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 15 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close-btn tech-modal-close" onClick={() => setSelectedTech(null)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>

              <div className="tech-modal-header">
                <span className="tech-modal-tag">Tech Analysis</span>
                <h3>{selectedTech}</h3>
              </div>

              <div className="tech-modal-stats-grid">
                <div className="tech-stat-box">
                  <span className="stat-number">{getProjectCountForTech(selectedTech)}</span>
                  <span className="stat-label">Projects Built</span>
                </div>
                <div className="tech-stat-box">
                  <span className="stat-number score-number">{getProficiencyScore(selectedTech)}<span>/100</span></span>
                  <span className="stat-label">Proficiency Score</span>
                </div>
              </div>

              <div className="tech-modal-footer">
                <p>Verified via Himaya's Portfolio Repository Metrics</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Get In Touch Modal Popup */}
      <AnimatePresence>
        {showModal && (
          <div className="modal-backdrop" onClick={() => setShowModal(false)}>
            <motion.div 
              className="modal-container"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-top-bar">
                <div className="modal-search-bar">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                  <span>Reach out</span>
                </div>
                <button className="modal-close-btn" onClick={() => setShowModal(false)}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
              </div>

              <form onSubmit={handleSendEmail} className="modal-msg-box">
                <div className="modal-msg-header">
                  <img src="profile3.png" alt="Himaya" className="modal-avatar" />
                  <div>
                    <h4>Send Himaya a message</h4>
                    <p>I read every one</p>
                  </div>
                </div>
                
                <textarea 
                  rows="3"
                  placeholder="Hey Himaya, I have a project idea..."
                  value={emailMessage}
                  onChange={(e) => setEmailMessage(e.target.value)}
                  className="modal-textarea"
                ></textarea>

                <div className="modal-msg-footer">
                  <span className="modal-hint">↵ to send</span>
                  <button type="submit" className="modal-continue-btn">
                    Continue →
                  </button>
                </div>
              </form>

              <div className="modal-grid-options">
                <a href={`https://wa.me/${portfolioData.phone.replace(/\s+/g, '')}`} target="_blank" rel="noopener noreferrer" className="modal-sub-card">
                  <div className="modal-sub-icon whatsapp-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                  </div>
                  <div>
                    <h4>WhatsApp Chat</h4>
                    <p>{portfolioData.phone}</p>
                  </div>
                </a>

                <a href={`mailto:${portfolioData.email}`} className="modal-sub-card">
                  <div className="modal-sub-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                  </div>
                  <div>
                    <h4>Email me</h4>
                    <p>{portfolioData.email}</p>
                  </div>
                </a>
              </div>

              <div className="modal-social-row">
                <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer" className="modal-social-pill">
                  <span>LinkedIn</span>
                </a>
                <a href={portfolioData.github} target="_blank" rel="noopener noreferrer" className="modal-social-pill">
                  <span>GitHub</span>
                </a>
                <a href="https://www.facebook.com/share/1BgL6N36fW/" target="_blank" rel="noopener noreferrer" className="modal-social-pill">
                  <span>Facebook</span>
                </a>
                <a href="https://www.instagram.com/himaperera2001?igsh=MTE4M2o2dGtxZzZkOQ==" target="_blank" rel="noopener noreferrer" className="modal-social-pill">
                  <span>Instagram</span>
                </a>
                <a href={`tel:${portfolioData.phone.replace(/\s+/g, '')}`} className="modal-social-pill phone-pill">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;