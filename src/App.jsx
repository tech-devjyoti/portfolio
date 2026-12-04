import React, { useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Menu, X,
  Code2, Layers3, Gauge, Terminal, ExternalLink, BriefcaseBusiness,
  GraduationCap, CheckCircle2
} from "lucide-react";

const skills = {
  "Frontend": ["React.js", "Next.js", "JavaScript", "HTML5", "CSS3"],
  "Backend": ["Node.js", "Express.js", "REST APIs"],
  "Database": ["MongoDB", "PostgreSQL"],
  "Testing & Tools": ["Jest", "Mocha", "Chai", "Sinon", "Git"]
};

const experience = [
  {
    role: "Software Engineer",
    company: "Vidhikarya Legal Law LLP",
    place: "Kolkata, West Bengal",
    period: "Aug 2025 — Mar 2026",
    points: [
      "Developed a full-stack web application from scratch for managing legal cases, clients, and document workflows.",
      "Integrated REST APIs for core CRUD operations, including case creation, tracking, and document sharing."
    ]
  },
  {
    role: "Software Engineer",
    company: "Jai Infoway Pvt Ltd",
    place: "Ranchi, Jharkhand",
    period: "Mar 2024 — Jul 2025",
    points: [
      "Implemented debounced search functionality, reducing response time to 150ms and improving the user experience.",
      "Integrated Global Payments and PayPal to facilitate secure transactions for 200+ users.",
      "Used Mocha, Chai, and Jest to improve application reliability, achieving 80%+ test coverage."
    ]
  }
];

const projects = [
  {
    name: "FoodTastic",
    type: "Food discovery application",
    description: "A responsive food app focused on a smooth browsing experience, efficient search, and perceived performance.",
    details: ["Shimmer UI & lazy loading", "Debounced search", "Reusable custom React hooks", "Parcel bundler"],
    link: "https://devjyotifoodapp.vercel.app",
    number: "01"
  },
  {
    name: "Netflix Clone",
    type: "Video streaming interface",
    description: "A movie discovery experience powered by TMDB, with dynamic content and user authentication flows.",
    details: ["TMDB API integration", "Dynamic movie data", "Login & sign-up flow", "Responsive interface"],
    link: "https://videoappdevjyoti.vercel.app",
    number: "02"
  }
];

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [["About", "#about"], ["Skills", "#skills"], ["Experience", "#experience"], ["Projects", "#projects"], ["Contact", "#contact"]];

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">D</span><span>debjyoti<span className="brand-dot">.</span></span></a>
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="mailto:devjyotidgr2023@gmail.com" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse-dot" /> SOFTWARE ENGINEER <span className="availability-divider">/</span> OPEN TO OPPORTUNITIES</div>
            <h1>Building digital<br /><span className="gradient-text">experiences</span> that<br />make an impact<span className="accent">.</span></h1>
            <p className="hero-description">I'm <strong>Debjyoti Mukherjee</strong>, a Software Engineer focused on building responsive, reliable, and high-performance web applications with React and Node.js.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="mailto:devjyotidgr2023@gmail.com"><Mail size={17} /> Get in touch</a>
            </div>
            <div className="hero-meta"><span><MapPin size={15} /> India</span><span className="meta-line" /><span>2+ years of experience</span></div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="visual-card">
              <div className="visual-card-top"><span className="window-dots"><i /><i /><i /></span><span className="file-label">developer.js</span><span className="code-status">●</span></div>
              <div className="code-content">
                <div><span className="line-no">01</span><span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}</div>
                <div><span className="line-no">02</span><span className="indent code-pink">name</span>: <span className="code-green">"Debjyoti"</span>,</div>
                <div><span className="line-no">03</span><span className="indent code-pink">role</span>: <span className="code-green">"Software Engineer"</span>,</div>
                <div><span className="line-no">04</span><span className="indent code-pink">stack</span>: [</div>
                <div><span className="line-no">05</span><span className="indent2 code-green">"React", "Node.js"</span></div>
                <div><span className="line-no">06</span><span className="indent">],</span></div>
                <div><span className="line-no">07</span><span className="indent code-pink">mindset</span>: <span className="code-green">"Always learning"</span></div>
                <div><span className="line-no">08</span>{'}'};</div>
              </div>
              <div className="visual-card-bottom"><span><span className="tiny-green" /> Available for new opportunities</span><span>JS</span></div>
            </div>
            <div className="float-chip chip-react"><Code2 size={16} /> React.js</div>
            <div className="float-chip chip-node"><Terminal size={16} /> Node.js</div>
            <div className="hero-orb"><span>DM</span></div>
          </div>
          <a className="scroll-indicator" href="#about"><span className="scroll-icon"><ArrowDown size={14} /></span> SCROLL TO EXPLORE</a>
        </section>

        <section className="section-wrap about-section" id="about">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Turning ideas into <span className="gradient-text">working products.</span></>} />
          <div className="about-grid">
            <div className="about-main">
              <p className="about-lead">I enjoy solving practical problems through clean code and thoughtful engineering.</p>
              <p className="body-copy">I’m a Software Engineer with 2+ years of experience building full-stack web applications. My work spans frontend development, REST API integration, performance optimization, payment integrations, and automated testing.</p>
              <p className="body-copy">I care about writing maintainable code, creating intuitive user experiences, and understanding how things work under the hood. I’m always looking to learn, improve, and contribute to meaningful products.</p>
              <div className="social-links">
                <a href="https://github.com/Djm2023" target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={13} /></a>
                <a href="https://www.linkedin.com/in/devjyoti-mukherjee-%F0%9F%9A%80-28709126a/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a>
              </div>
            </div>
            <div className="stats-grid">
              <div className="stat-card"><span className="stat-number">2<span>+</span></span><span className="stat-label">Years of experience</span></div>
              <div className="stat-card"><span className="stat-number">5<span>K+</span></span><span className="stat-label">Users served by applications</span></div>
              <div className="stat-card"><span className="stat-number">80<span>%+</span></span><span className="stat-label">Test coverage achieved</span></div>
              <div className="stat-card"><span className="stat-number">150<span>ms</span></span><span className="stat-label">Optimized search response</span></div>
            </div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <SectionHeading eyebrow="MY TOOLKIT" title={<>Technologies I work <span className="gradient-text">with.</span></>} text="A practical toolkit for building and testing modern web applications." />
          <div className="skills-grid">
            {Object.entries(skills).map(([group, items], index) => <div className="skill-card" key={group}>
              <div className="skill-icon">{[<Code2 />, <Layers3 />, <Gauge />, <Terminal />][index]}</div>
              <h3>{group}</h3>
              <div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div>
            </div>)}
          </div>
        </section>

        <section className="section-wrap experience-section" id="experience">
          <SectionHeading eyebrow="WHERE I'VE WORKED" title={<>Experience & <span className="gradient-text">growth.</span></>} text="The teams and products that have shaped my engineering journey." />
          <div className="timeline">
            {experience.map((job, index) => <article className="timeline-item" key={job.company}>
              <div className="timeline-marker">{index + 1}</div>
              <div className="experience-card">
                <div className="experience-top"><div><span className="job-period">{job.period}</span><h3>{job.role}</h3><div className="company-name">{job.company}</div></div><span className="job-location"><MapPin size={14} /> {job.place}</span></div>
                <ul>{job.points.map(point => <li key={point}><CheckCircle2 size={16} /> <span>{point}</span></li>)}</ul>
              </div>
            </article>)}
          </div>
          <div className="education-strip"><div className="education-icon"><GraduationCap /></div><div><span className="job-period">AUG 2015 — MAY 2019</span><h3>B.Tech in Electrical Engineering</h3><p>C.V. Raman College of Engineering <span>·</span> GPA: 8.34/10</p></div></div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <SectionHeading eyebrow="SELECTED WORK" title={<>Projects built with <span className="gradient-text">purpose.</span></>} text="A couple of projects where I applied my skills to create useful web experiences." />
          <div className="projects-grid">
            {projects.map(project => <article className="project-card" key={project.name}>
              <div className={`project-preview ${project.number === "01" ? "food-preview" : "movie-preview"}`}>
                <div className="preview-top"><span>{project.number === "01" ? "FOOD / DISCOVERY" : "MOVIES / STREAMING"}</span><span>FEATURED PROJECT</span></div>
                {project.number === "01" ? <div className="food-art"><div className="food-circle"><span>✳</span></div><div className="food-caption">good food<br /><b>good mood.</b></div><div className="food-pill">Explore menu ↗</div></div> :
                  <div className="movie-art"><div className="movie-poster poster-one">CINEMA<br /><b>UNIVERSE</b></div><div className="movie-poster poster-two">THE<br /><b>STORY</b></div><div className="movie-poster poster-three">BEYOND<br /><b>SPACE</b></div></div>}
              </div>
              <div className="project-content">
                <div className="project-title-row"><div><span className="project-type">{project.type}</span><h3>{project.name}</h3></div><a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}><ArrowUpRight /></a></div>
                <p>{project.description}</p>
                <div className="project-tags">{project.details.map(detail => <span key={detail}>{detail}</span>)}</div>
                <a className="text-link" href={project.link} target="_blank" rel="noreferrer">View live project <ExternalLink size={14} /></a>
              </div>
            </article>)}
          </div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <div className="contact-panel">
            <div className="contact-glow" />
            <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
            <h2>Let's build something<br /><span className="gradient-text">meaningful together.</span></h2>
            <p>I'm interested in opportunities where I can solve problems, grow as an engineer, and help build great products.</p>
            <a className="button button-primary contact-button" href="mailto:devjyotidgr2023@gmail.com">Say hello <Mail size={17} /></a>
            <div className="contact-email">devjyotidgr2023@gmail.com</div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">D</span><span>debjyoti<span className="brand-dot">.</span></span></a>
        <span>Designed & built by Debjyoti Mukherjee</span>
        <span>© {new Date().getFullYear()} · All rights reserved</span>
      </footer>
    </div>
  );
}

export default App;
