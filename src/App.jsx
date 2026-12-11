import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  Heart,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  Send,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react';

const navigation = [
  ['About', 'about'],
  ['Education', 'education'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Resume', 'resume'],
  ['Contact', 'contact'],
];

const skillGroups = [
  { title: 'Programming', icon: Code2, skills: ['Python', 'JavaScript'] },
  { title: 'Web development', icon: Layers3, skills: ['HTML', 'CSS', 'React.js', 'Node.js'] },
  { title: 'Database & tools', icon: BookOpen, skills: ['Supabase', 'Git', 'GitHub'] },
  { title: 'Working with people', icon: Heart, skills: ['Problem solving', 'Teamwork', 'Communication'] },
];

const projects = [
  {
    number: '01',
    name: 'AI Concept Explainer',
    category: 'AI learning tool',
    description:
      'An AI-powered learning tool that explains complex concepts clearly with accessible examples and simple breakdowns.',
    stack: ['AI', 'Web application'],
    githubUrl: 'https://github.com/prashanthr172007-sudo/AI-Concept-Explainer',
    demoUrl: 'https://ai-concept-explainer-pi.vercel.app?_vercel_share=AZPWH8DoeePQIsoj9pIB9bdZgolSEZFc',
    mark: 'AI',
    tone: 'mint',
  },
  {
    number: '02',
    name: 'Smart Task Manager',
    category: 'Productivity application',
    description:
      'A task management web application with user authentication and CRUD operations to keep everyday work organized.',
    stack: ['React.js', 'Supabase'],
    githubUrl: '',
    demoUrl: '',
    mark: 'TM',
    tone: 'violet',
  },
  {
    number: '03',
    name: 'IoT Assistance Cap',
    category: 'Academic IoT project',
    description:
      'An assistive technology concept focused on obstacle awareness and supporting navigation for people with visual impairments.',
    stack: ['IoT', 'Assistive technology'],
    githubUrl: '',
    demoUrl: '',
    mark: 'IoT',
    tone: 'blue',
  },
];

const credentials = [
  { title: 'IBM Certification in Python', kind: 'Certification', icon: Award },
  { title: 'Innovation and Entrepreneurship', kind: 'Certification', icon: Sparkles },
  { title: 'Web Development Hackathon', kind: 'Achievement', icon: Code2 },
  { title: 'Smart India Hackathon (SIH)', kind: 'Achievement', icon: Award },
];

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`section-heading${light ? ' section-heading-light' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Prashanth R. home">
          <span className="brand-mark">P</span>
          <span>prashanth<span className="brand-period">.</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav id="primary-navigation" className={`nav-links${menuOpen ? ' nav-open' : ''}`}>
          {navigation.map(([label, target]) => (
            <a key={target} href={`#${target}`} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-copy">
        <div className="availability"><span /> Open to learning & opportunities</div>
        <p className="hero-kicker">Hello, I&apos;m</p>
        <h1>Prashanth <span>R.</span></h1>
        <p className="hero-role">Computer Science Engineering Student <span>·</span> AIML Enthusiast <span>·</span> Aspiring AI Engineer</p>
        <p className="hero-intro">
          I am a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at REVA University. I am interested in programming, web development, and exploring new technologies. I enjoy learning by building projects and solving practical problems.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">View My Projects <ArrowRight size={17} /></a>
          <a className="button button-secondary" href="#contact">Contact Me <ArrowUpRight size={16} /></a>
        </div>
        <div className="hero-socials" aria-label="Social profiles">
          <a href="https://github.com/prashanthr172007-sudo" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={18} />
          </a>
          <a href="https://www.linkedin.com/in/prashanth-r-769220385/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
          <a href="mailto:prashanthr172007@gmail.com" aria-label="Email">
            <Mail size={18} />
          </a>
          <span className="social-divider" />
          <span className="hero-location">Based in India</span>
        </div>
      </div>

      <div className="hero-visual" aria-label="Profile image placeholder">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="hero-glow" />
        <div className="profile-card">
          <div className="profile-card-top"><span>PROFILE / 001</span><span className="profile-live" /></div>
          <div className="profile-avatar"><UserRound size={82} strokeWidth={1.1} /></div>
          <p className="profile-name">Prashanth R.</p>
          <p className="profile-caption">Curious mind. Building what&apos;s next.</p>
          <div className="profile-card-bottom">
            <span><span className="tiny-dot" /> AIML STUDENT</span>
            <span>2026</span>
          </div>
        </div>
        <div className="floating-note note-top"><span className="note-icon"><Code2 size={16} /></span><span>Build. Learn. Repeat.</span></div>
        <div className="floating-note note-bottom"><span className="note-spark">✳</span><span>Exploring AI &amp; ML</span></div>
        <span className="visual-coordinate">13°08&apos; N&nbsp; 77°34&apos; E</span>
      </div>
      <a className="scroll-cue" href="#about"><ArrowDown size={15} /> Scroll to explore</a>
    </section>
  );
}

function About() {
  return (
    <section className="section section-about" id="about">
      <div className="section-shell about-layout">
        <SectionHeading eyebrow="A little about me" title={<>Curious by nature.<br /><span>Driven by possibility.</span></>} />
        <div className="about-copy">
          <p className="about-lead">
            I&apos;m pursuing a B.Tech in Computer Science Engineering, specializing in Artificial Intelligence and Machine Learning at REVA University.
          </p>
          <p>
            I&apos;m interested in AI, machine learning, Python programming, and web development. I&apos;m motivated by the chance to turn new ideas into useful applications, and I&apos;m always ready to learn something new along the way.
          </p>
          <a className="text-link" href="#education">More about my journey <ArrowDownRight size={17} /></a>
        </div>
        <div className="about-facts">
          <div className="fact-card"><span className="fact-number">03</span><span>Current semester</span></div>
          <div className="fact-card"><span className="fact-number">AI<span className="fact-amp">&amp;</span>ML</span><span>Area of specialization</span></div>
          <div className="fact-card"><span className="fact-number">∞</span><span>Things left to learn</span></div>
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section section-education" id="education">
      <div className="section-shell">
        <SectionHeading
          eyebrow="The learning journey"
          title={<>Education &amp; <span>foundations.</span></>}
          description="A strong academic foundation, with plenty still to explore."
        />
        <div className="education-grid">
          <article className="education-card education-current">
            <div className="education-card-top">
              <span className="education-icon"><GraduationCap size={21} /></span>
              <span className="education-status"><span /> Currently studying</span>
            </div>
            <p className="education-period">B.TECH <span>·</span> 3RD SEMESTER</p>
            <h3>REVA University</h3>
            <p className="education-detail">Computer Science Engineering</p>
            <p className="education-specialty">Artificial Intelligence and Machine Learning</p>
            <div className="education-footer"><span>Bengaluru, India</span><span>Undergraduate</span></div>
          </article>
          <article className="education-card">
            <div className="education-card-top">
              <span className="education-icon education-icon-muted"><BookOpen size={20} /></span>
              <span className="education-status education-status-muted">PRE-UNIVERSITY</span>
            </div>
            <p className="education-period">CLASS 12 <span>·</span> PUC</p>
            <h3>BGS PU College</h3>
            <p className="education-detail">Pre-University Course</p>
            <p className="education-score"><strong>95%</strong><span>Final score</span></p>
            <div className="education-footer"><span>Pre-University education</span><span>Completed</span></div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section section-skills" id="skills">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Tools in my toolkit"
          title={<>Skills I&apos;m <span>growing with.</span></>}
          description="A practical mix of technologies I use to learn, build, and collaborate."
          light
        />
        <div className="skills-grid">
          {skillGroups.map(({ title, icon: Icon, skills }) => (
            <article className="skill-card" key={title}>
              <div className="skill-card-heading"><span className="skill-icon"><Icon size={19} /></span><h3>{title}</h3></div>
              <div className="skill-tags">{skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}</div>
            </article>
          ))}
        </div>
        <div className="skills-footnote"><span className="footnote-line" /> Always learning, always building <ArrowRight size={15} /></div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className={`project-art project-art-${project.tone}`}>
        <div className="project-art-grid" />
        <span className="project-monogram">{project.mark}</span>
        <span className="project-number">{project.number} / 03</span>
        <ArrowUpRight className="project-art-arrow" size={20} />
      </div>
      <div className="project-card-content">
        <p className="project-category">{project.category}</p>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        <div className="project-links">
          <a
            href={project.githubUrl || '#contact'}
            aria-label={project.githubUrl ? `View the ${project.name} GitHub repository` : `Ask for the ${project.name} GitHub repository`}
            {...(project.githubUrl ? { target: '_blank', rel: 'noreferrer' } : {})}
          >
            GitHub <Github size={15} /><span className="project-link-placeholder">{project.githubUrl ? 'view repository' : 'upon request'}</span>
          </a>
          <a
            href={project.demoUrl || '#contact'}
            aria-label={project.demoUrl ? `Open the ${project.name} live demo` : `Ask for a live demo of ${project.name}`}
            {...(project.demoUrl ? { target: '_blank', rel: 'noreferrer' } : {})}
          >
            Live demo <ExternalLink size={14} /><span className="project-link-placeholder">{project.demoUrl ? 'open demo' : 'upon request'}</span>
          </a>
        </div>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section className="section section-projects" id="projects">
      <div className="section-shell">
        <div className="projects-heading-row">
          <SectionHeading
            eyebrow="Selected work"
            title={<>A few things I&apos;ve <span>been building.</span></>}
            description="Projects that bring ideas to life through code, curiosity, and collaboration."
          />
          <a className="projects-github-link" href="https://github.com/prashanthr172007-sudo" target="_blank" rel="noreferrer">
            More on GitHub <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="projects-grid">{projects.map((project) => <ProjectCard key={project.number} project={project} />)}</div>
      </div>
    </section>
  );
}

function Recognition() {
  return (
    <section className="section section-recognition" id="recognition">
      <div className="section-shell recognition-layout">
        <div className="recognition-intro">
          <span className="eyebrow">Milestones along the way</span>
          <h2>Learning, building<br />&amp; <span>showing up.</span></h2>
          <p>Experiences that keep me curious and moving forward.</p>
        </div>
        <div className="credential-grid">
          {credentials.map(({ title, kind, icon: Icon }, index) => (
            <article className="credential-card" key={title}>
              <span className={`credential-icon credential-icon-${index}`}><Icon size={18} /></span>
              <div><span className="credential-kind">{kind}</span><h3>{title}</h3></div>
              <ArrowUpRight className="credential-arrow" size={16} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Resume() {
  const [resumeStatus, setResumeStatus] = useState('checking');

  useEffect(() => {
    let active = true;

    async function checkResume() {
      try {
        const response = await fetch('/resume.pdf', { method: 'HEAD' });
        const contentType = response.headers.get('content-type')?.toLowerCase() || '';

        if (!active) return;
        if (response.ok && contentType.includes('application/pdf')) {
          setResumeStatus('available');
        } else if (response.status === 404 || contentType.includes('text/html')) {
          setResumeStatus('missing');
        } else {
          setResumeStatus('error');
        }
      } catch {
        if (active) setResumeStatus('error');
      }
    }

    checkResume();
    return () => {
      active = false;
    };
  }, []);

  const resumeMessage = {
    checking: 'Checking whether a resume PDF is available.',
    available: 'Your resume PDF is ready to download.',
    missing: <>Add your PDF as <code>public/resume.pdf</code> to enable the download.</>,
    error: 'Could not verify the resume PDF. Please try again later.',
  }[resumeStatus];

  return (
    <section className="section section-resume" id="resume">
      <div className="section-shell resume-panel">
        <div className="resume-orb" />
        <div className="resume-copy">
          <span className="eyebrow">A closer look</span>
          <h2>Want the full<br /><span>story?</span></h2>
          <p role="status">{resumeMessage}</p>
        </div>
        {resumeStatus === 'available' ? (
          <a className="button button-resume" href="/resume.pdf" download="Prashanth-R-Resume.pdf">
            Download Resume <ArrowDown size={16} />
          </a>
        ) : (
          <button className="button button-resume" type="button" disabled>
            Download Resume <ArrowDown size={16} />
          </button>
        )}
      </div>
    </section>
  );
}

function Contact() {
  const [formMessage, setFormMessage] = useState({ type: '', text: '' });

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) {
      setFormMessage({ type: 'error', text: 'Please complete each field with a valid email address.' });
      return;
    }

    const values = new FormData(form);
    const subject = String(values.get('subject')).trim();
    const body = [
      `From: ${String(values.get('name')).trim()}`,
      `Reply to: ${String(values.get('email')).trim()}`,
      '',
      String(values.get('message')).trim(),
    ].join('\n');
    const mailto = `mailto:prashanthr172007@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setFormMessage({ type: 'success', text: 'Your email app should open with your message ready. It has not been sent by this website.' });
    form.reset();
  }

  return (
    <section className="section section-contact" id="contact">
      <div className="section-shell contact-layout">
        <div className="contact-copy">
          <span className="eyebrow">Have a question or an idea?</span>
          <h2>Let&apos;s make<br /><span>something matter.</span></h2>
          <p>I&apos;m always happy to connect, learn from others, and explore interesting opportunities.</p>
          <a className="contact-email" href="mailto:prashanthr172007@gmail.com"><Mail size={18} /> prashanthr172007@gmail.com <ArrowUpRight size={16} /></a>
          <div className="contact-details">
            <div className="contact-detail"><span>NAME</span><strong>Prashanth R.</strong></div>
            <a href="tel:+917438901245"><span>PHONE</span>+91 7438901245</a>
            <a href="https://www.linkedin.com/in/prashanth-r-769220385/" target="_blank" rel="noreferrer"><span>LINKEDIN</span>Connect with me <ArrowUpRight size={14} /></a>
            <a href="https://github.com/prashanthr172007-sudo" target="_blank" rel="noreferrer"><span>GITHUB</span>See what I&apos;m building <ArrowUpRight size={14} /></a>
          </div>
        </div>

        <form className="contact-form" noValidate onSubmit={handleSubmit}>
          <div className="form-heading"><MessageCircle size={19} /><span>Send a message</span></div>
          <label htmlFor="contact-name">Your name</label>
          <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="How should I address you?" required maxLength={100} />
          <label htmlFor="contact-email">Email address</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
          <label htmlFor="contact-subject">Subject</label>
          <input id="contact-subject" name="subject" type="text" placeholder="What would you like to discuss?" required maxLength={150} />
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows="4" placeholder="Write your message here..." required maxLength={3000} />
          {formMessage.text && <p className={`form-message form-message-${formMessage.type}`} role="status">{formMessage.text}</p>}
          <button className="button button-primary form-submit" type="submit">Open email app <Send size={16} /></button>
          <p className="form-note">This form opens your email app; it doesn&apos;t send or store your message.</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">P</span><span>prashanth<span className="brand-period">.</span></span></a>
        <p>Designed with curiosity <span>✳</span> Built to keep learning.</p>
        <span className="footer-copy">© {new Date().getFullYear()} Prashanth R.</span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Recognition />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
