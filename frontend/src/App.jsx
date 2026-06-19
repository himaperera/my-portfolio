import { useEffect, useState } from 'react';
import { portfolioData } from './data';

function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Background Layer with Tracking FX */}
      <div className="bg-layer">
        <div className="bg-grid"></div>
        <div className="bg-glow-2"></div>
      </div>

      {/* Trailing Custom Cursor Custom Controls */}
      <div 
        className="bg-glow" 
        style={{ transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0)` }}
      ></div>
      <div 
        className="cursor-dot" 
        style={{ transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0)` }}
      ></div>

      <div className="shell">
        {/* NEW: Horizontal Fixed Top Navigation Bar */}
        <nav className="navbar">
          <div className="brand">himaya<span>.dev</span></div>
          <ul className="nav-links">
            <li><a href="#about"><span className="ext">~/</span>about</a></li>
            <li><a href="#skills"><span className="ext">~/</span>skills</a></li>
            <li><a href="#projects"><span className="ext">~/</span>projects</a></li>
            <li><a href="#contact"><span className="ext">~/</span>contact</a></li>
          </ul>
        </nav>

        <main>
          {/* Hero Section */}
          <section className="hero" id="top">
            <div className="hero-card">
              <div className="hero-titlebar">
                <div className="dot r"></div><div className="dot y"></div><div className="dot g"></div>
                <span>profile.ts</span>
              </div>
              <div className="hero-body">
                <div className="hero-flex">
                  <div className="hero-text">
                    <div className="code-line anim" style={{ '--d': '0s' }}>
                      <span className="kw">const</span> developer <span className="kw">=</span> {'{'}
                    </div>
                    <div className="code-line indent anim" style={{ '--d': '0.15s' }}>
                      role: <span className="str">"Software Engineering Undergraduate"</span>,
                    </div>
                    <div className="code-line indent anim" style={{ '--d': '0.3s' }}>
                      stack: <span className="fn">["MERN", "Spring Boot", "Flutter", "PHP"]</span>,
                    </div>
                    <div className="code-line anim" style={{ '--d': '0.45s' }}>{'}'}</div>

                    <h1 className="hero-name anim" style={{ '--d': '0.6s' }}>{portfolioData.name}</h1>
                    <div className="hero-role anim" style={{ '--d': '0.75s' }}>{portfolioData.role}</div>

                    <p className="hero-summary anim" style={{ '--d': '0.9s' }}>
                      {portfolioData.summary}
                    </p>

                    <div className="hero-links anim" style={{ '--d': '1.05s' }}>
                      <a className="btn primary" href="#projects">View Projects</a>
                      <a className="btn" href={portfolioData.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                      <a className="btn" href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                      <a className="btn" href={`mailto:${portfolioData.email}`}>Email Me</a>
                    </div>
                  </div>

                  {/* NEW Animation Circle with Rotating Text Badge */}
                  <div className="hero-photo-container anim" style={{ '--d': '0.4s' }}>
                    <div className="spinning-text-layer">
                      <svg viewBox="0 0 100 100" width="100%" height="100%">
                        <path id="circlePath" d="M 50, 50 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" fill="none" />
                        <text fill="var(--muted)" fontSize="6.2" fontFamily="var(--mono)" letterSpacing="1px">
                          <textPath xlinkHref="#circlePath">
                            HIMAYA PERERA • FULL-STACK DEVELOPER • QA ENGINEER • 
                          </textPath>
                        </text>
                      </svg>
                    </div>
                    <div className="hero-photo">
                      {/* Using your original image file */}
                      <img src="profile.png" alt={`Portrait of ${portfolioData.name}`} />
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </section>

          {/* About / Education */}
          <section className="section" id="about">
            <div className="tag">01 · About</div>
            <h2>Education &amp; Background</h2>
            <p style={{ marginBottom: '30px' }}>
              A Software Engineering undergraduate building practical experience across web, mobile,
              and enterprise systems — from cross-platform Flutter apps to MERN-stack platforms and
              Java EE backends.
            </p>

            {portfolioData.education.map((edu, index) => (
              <div className="edu-item" key={index}>
                <h3>{edu.title}</h3>
                <div className="meta">{edu.meta}</div>
                <div className="sub">{edu.sub}</div>
              </div>
            ))}
          </section>

          {/* Technical Toolkit */}
          <section className="section" id="skills">
            <div className="tag">02 · Skills</div>
            <h2>Technical Toolkit</h2>
            <div className="skills-grid">
              {portfolioData.skills.map((skill, index) => (
                <div className="skill-card" key={index}>
                  <h3>{skill.category}</h3>
                  <div className="pillset">
                    {skill.items.map((item, i) => (
                      <span className="pill" key={i}>{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* NEW: Projects Showcase in Grid Cards */}
          <section className="section" id="projects">
            <div className="tag">03 · Projects</div>
            <h2>Selected Work</h2>

            <div className="projects-grid">
              {portfolioData.projects.map((project, index) => (
                <div className="project-card" key={index}>
                  {/* Image Holder Box for each project */}
                  <div className="project-img-wrapper">
                    {/* If you have a real image path in data.js (e.g. project.img), map it here. Otherwise it fallbacks safely */}
                    <img src={project.img || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop"} alt={project.title} />
                  </div>
                  
                  <div className="project-card-body">
                    <div className="project-card-head">
                      <h3 className="project-card-title font-bold">{project.title}</h3>
                      <span className="project-card-year">{project.year}</span>
                    </div>
                    <p className="project-card-desc">{project.desc}</p>
                    
                    <div className="project-card-footer">
                      <div className="pillset">
                        {project.tags.map((tag, i) => (
                          <span className="pill" key={i}>{tag}</span>
                        ))}
                      </div>
                      <a className="repo font-mono text-sm inline-block" href={project.github} target="_blank" rel="noopener noreferrer">
                        View on GitHub →
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Contact Section */}
          <section className="section contact" id="contact">
            <div className="tag">04 · Contact</div>
            <h2>Get In Touch</h2>
            <p>Open to internship and graduate opportunities in full-stack and mobile development.</p>

            <div className="contact-grid">
              <a className="contact-card" href={`mailto:${portfolioData.email}`}>
                <div className="label">Email</div>
                <div className="value">{portfolioData.email}</div>
              </a>
              <a className="contact-card" href={`tel:${portfolioData.phone.replace(/\s+/g, '')}`}>
                <div className="label">Phone</div>
                <div className="value">{portfolioData.phone}</div>
              </a>
              <a className="contact-card" href={portfolioData.github} target="_blank" rel="noopener noreferrer">
                <div className="label">GitHub</div>
                <div className="value">github.com/your-username</div>
              </a>
              <a className="contact-card" href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer">
                <div className="label">LinkedIn</div>
                <div className="value">linkedin.com/in/your-profile</div>
              </a>
              <a className="contact-card" href="#top">
                <div className="label">Location</div>
                <div className="value">{portfolioData.location}</div>
              </a>
            </div>
          </section>

          <footer>
            © 2026 {portfolioData.name} — Built with React &amp; a love for clean code.
          </footer>
        </main>
      </div>
    </>
  );
}

export default App;