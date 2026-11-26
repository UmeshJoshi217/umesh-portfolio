
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight, Mail, Menu, X,
  Code2, Monitor, Database, Terminal, GraduationCap,
  ExternalLink, MapPin, Download, Sparkles
} from "lucide-react";
import "./index.css";

const projects = [
  {
    number: "01",
    name: "JARVIS",
    category: "AI / PERSONAL ASSISTANT",
    description:
      "A personal voice-controlled AI assistant with speech recognition, local AI integration and PC automation.",
    tags: ["Python", "Whisper", "Ollama", "AI"],
    status: "In Development",
    icon: "✳",
  },
  {
    number: "02",
    name: "Sportix Nepal",
    category: "E-COMMERCE / WEB DEVELOPMENT",
    description:
      "A modern men's fashion e-commerce platform designed to deliver a smooth and premium online shopping experience.",
    tags: ["React", "JavaScript", "PostgreSQL", "Prisma"],
    status: "In Development",
    icon: "◈",
  },
  {
    number: "03",
    name: "BundleBucket",
    category: "ENTREPRENEURSHIP / E-COMMERCE",
    description:
      "A gifting business focused on curated gift combinations, thoughtful products and a convenient shopping experience.",
    tags: ["Branding", "E-commerce", "Marketing"],
    status: "Business Project",
    icon: "▣",
  },
];

const skills = [
  {
    icon: Code2,
    title: "Programming",
    items: ["Python", "JavaScript", "HTML", "CSS"],
  },
  {
    icon: Monitor,
    title: "Web Development",
    items: ["React", "Responsive Design", "Vite"],
  },
  {
    icon: Database,
    title: "Database & Backend",
    items: ["PostgreSQL", "Prisma", "API Fundamentals"],
  },
  {
    icon: Terminal,
    title: "Technology",
    items: ["Git & GitHub", "Networking", "Linux Fundamentals", "AI Tools"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function Reveal({ children, delay = 0 }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["About", "Skills", "Projects", "Education", "Contact"];

  return (
    <nav className="navbar">
      <a href="#home" className="brand">
        UJ<span>.</span>
      </a>

      <div className={`nav-links ${open ? "nav-open" : ""}`}>
        {links.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`}
             onClick={() => setOpen(false)}>
            {link}
          </a>
        ))}
        <a href="#contact" className="nav-hire"
           onClick={() => setOpen(false)}>
          Let's Talk <ArrowUpRight size={15} />
        </a>
      </div>

      <button className="menu-button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation">
        {open ? <X /> : <Menu />}
      </button>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-glow" />

      <div className="hero-content">
        <Reveal>
          <div className="availability">
            <span className="pulse-dot" />
            OPEN TO OPPORTUNITIES
          </div>

          <p className="eyebrow">HELLO, I'M</p>

          <h1>
            Umesh <span>Joshi.</span>
          </h1>

          <h2>
            Aspiring Software
            <span className="gradient-text"> Developer</span>
          </h2>

          <p className="hero-description">
            Building my future through technology, creativity and
            continuous learning. Interested in software development,
            artificial intelligence and solving real-world problems.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="button-primary">
              Explore My Work <ArrowUpRight size={17} />
            </a>
            <a href="/resume.pdf" className="button-secondary" download>
              My Resume <Download size={16} />
            </a>
          </div>

          <div className="hero-location">
            <MapPin size={15} /> Nepal
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.2}>
        <div className="hero-image-wrap">
          <div className="image-outline" />
          <img
            src="/profile.jpg"
            alt="Umesh Joshi"
            className="profile-image"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <div className="image-placeholder">
            <span>UJ</span>
            <small>YOUR PHOTO HERE</small>
          </div>
          <div className="floating-card">
            <Sparkles size={17} />
            <div>
              <strong>Always Learning</strong>
              <small>Always Building</small>
            </div>
          </div>
        </div>
      </Reveal>

      <a href="#about" className="scroll-indicator">
        SCROLL TO EXPLORE <span />
      </a>
    </section>
  );
}

function SectionHeading({ label, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <Reveal>
        <SectionHeading
          label="01 — ABOUT ME"
          title={<>A little about <span>my journey.</span></>}
          description="Curiosity drives me. Technology gives me the tools to turn that curiosity into something meaningful."
        />
      </Reveal>

      <div className="about-grid">
        <Reveal>
          <div className="about-main">
            <h3>Learning today. Building for tomorrow.</h3>
            <p>
              I'm a Bachelor of Computer Science and Information
              Technology (BCSIT) student at Uniglobe College,
              affiliated with Pokhara University, Nepal.
            </p>
            <p>
              I'm developing my skills in programming and web
              development while exploring artificial intelligence,
              cybersecurity and emerging technologies.
            </p>
            <p>
              I believe in learning by building. My goal is to
              transform ideas into useful products, develop strong
              technical foundations and grow into a capable software
              professional.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="about-side">
            <div className="about-stat">
              <span>01</span>
              <div>
                <strong>Curious Mind</strong>
                <p>Always exploring new technologies.</p>
              </div>
            </div>
            <div className="about-stat">
              <span>02</span>
              <div>
                <strong>Practical Learner</strong>
                <p>Learning through real-world projects.</p>
              </div>
            </div>
            <div className="about-stat">
              <span>03</span>
              <div>
                <strong>Future Focused</strong>
                <p>Building skills for a career in technology.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section" id="skills">
      <Reveal>
        <SectionHeading
          label="02 — MY TOOLKIT"
          title={<>Skills & <span>technologies.</span></>}
          description="Technologies I'm learning, exploring and using in my projects."
        />
      </Reveal>

      <div className="skills-grid">
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <Reveal key={skill.title} delay={index * 0.08}>
              <div className="skill-card">
                <div className="skill-icon"><Icon size={22} /></div>
                <h3>{skill.title}</h3>
                <div className="skill-tags">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
      <p className="skill-note">
        * Skills are at different stages of learning and practical experience.
      </p>
    </section>
  );
}

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <Reveal>
        <SectionHeading
          label="03 — SELECTED WORK"
          title={<>Ideas into <span>projects.</span></>}
          description="A selection of technical and entrepreneurial projects I'm working on."
        />
      </Reveal>

      <div className="projects-list">
        {projects.map((project, index) => (
          <Reveal key={project.number} delay={index * 0.1}>
            <article className="project-card">
              <div className="project-number">{project.number}</div>
              <div className="project-symbol">{project.icon}</div>
              <div className="project-info">
                <p className="eyebrow">{project.category}</p>
                <h3>{project.name}</h3>
                <p className="project-description">
                  {project.description}
                </p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
              <div className="project-status">
                <span /> {project.status}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section" id="education">
      <Reveal>
        <SectionHeading
          label="04 — EDUCATION"
          title={<>My academic <span>background.</span></>}
        />
      </Reveal>

      <Reveal>
        <div className="education-card">
          <div className="education-icon"><GraduationCap size={28} /></div>
          <div>
            <p className="eyebrow">CURRENTLY PURSUING</p>
            <h3>Bachelor of Computer Science and Information Technology</h3>
            <p>Uniglobe College · Pokhara University</p>
            <span className="education-detail">
              BCSIT · Undergraduate
            </span>
          </div>
          <span className="education-year">IN PROGRESS</span>
        </div>
      </Reveal>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <Reveal>
        <div className="contact-box">
          <p className="eyebrow">05 — GET IN TOUCH</p>

          <h2>
            Have an idea?
            <br />
            <span>Let's build something.</span>
          </h2>

          <p>
            Interested in collaborating, discussing technology or
            exploring opportunities? I'd love to hear from you.
          </p>

          <a href="mailto:umeshjoshi938@gmail.com" className="button-primary">
            Say Hello <Mail size={17} />
          </a>

          <div className="social-links">
            <a href="https://github.com/UmeshJoshi217" target="_blank" rel="noreferrer" aria-label="GitHub">
              <Code2 />
            </a>

            <a href="https://www.linkedin.com/in/umesh-joshi-314a5a33a/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <ExternalLink />
            </a>

            <a href="mailto:umeshjoshi938@gmail.com" aria-label="Email">
              <Mail />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="brand">UJ<span>.</span></a>
      <p>Designed & built with curiosity by Umesh Joshi.</p>
      <a href="#home" className="back-top">
        BACK TO TOP ↑
      </a>
      <small>© {new Date().getFullYear()} Umesh Joshi. All rights reserved.</small>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
