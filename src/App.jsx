import React, { useEffect, useRef, useState } from "react";
import { Routes, Route, Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { StarfieldCanvas, WireframePolyhedron } from "./components/CosmicVisuals";
import { TiltCard } from "./components/TiltCard";
import { ZiaLogo } from "./components/ZiaLogo";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Code2,
  Database,
  Download,
  ExternalLink,
  Github,
  Menu,
  X
} from "lucide-react";

const profile = {
  firstName: "Zia Ur",
  lastName: "Rehman",
  name: "Zia Ur Rehman",
  brandName: "CodeByZia",
  brandInitial: "Z",
  role: "Web Developer & AI / ML Engineer",
  location: "Pakistan",
  email: "contactmrzia786@gmail.com",
  github: "https://github.com/MrZiaUrRehman786",
  githubHandle: "@MrZiaUrRehman786",
  linkedin: "https://www.linkedin.com/in/zia-ur-rehman-345900326/?skipRedirect=true",
  linkedinHandle: "in/zia-ur-rehman",
  resume: "/resume.pdf",
  image: "/profile-cutout.png",
  fallbackImage: "/profile2.jpeg",
  intro:
    "I design and build full-stack web applications and AI/ML solutions, turning complex algorithms and data pipelines into fast, responsive user experiences."
};

const marqueeItems = [
  { text: "Full-Stack Web", outlined: false },
  { text: "AI & Machine Learning", outlined: true },
  { text: "Deep Learning", outlined: false },
  { text: "React & Node.js", outlined: true },
  { text: "Data Science", outlined: false },
  { text: "Python & PyTorch", outlined: true },
  { text: "UI Engineering", outlined: false },
  { text: "REST APIs", outlined: true }
];

const projects = [
  {
    slug: "event-management-system",
    number: "01",
    title: "Event Management System",
    category: "Full-Stack Web App · Campus Platform",
    icon: Database,
    image: "/event.jpg",
    summary:
      "A centralized university event booking, registration, and attendee tracking platform with role-based access for organizers and students.",
    description:
      "A comprehensive event management platform engineered for campus communities. Features role-based access for organizers and attendees, interactive schedules, automated ticketing, and admin moderation dashboards.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "REST API"],
    metrics: ["Role-based access", "Dynamic registrations", "Admin analytics dashboard"],
    architecture: [
      "Client UI",
      "Express API",
      "JWT Auth",
      "MongoDB",
      "Cloud Assets",
      "Notification Service"
    ],
    github: "https://github.com/MrZiaUrRehman786",
    demo: ""
  },
  {
    slug: "portfolio-development",
    number: "02",
    title: "Portfolio Development",
    category: "Frontend & UI/UX · Web Engineering",
    icon: Code2,
    image: "/portfolio.png",
    summary:
      "A high-performance developer portfolio engineered with modern React paradigms, fluid routing, modular architecture, and crisp responsive UI.",
    description:
      "A responsive single-page portfolio engineered with modern React paradigms, dynamic routing, reusable modular components, and optimized CSS layout styling.",
    tags: ["React", "React Router", "Vite", "Modern CSS", "Responsive Design"],
    metrics: ["Sub-second load", "100% responsive", "Accessible UI components"],
    architecture: [
      "Vite Bundle",
      "React Router",
      "Theme Engine",
      "Dynamic Render",
      "Static Deployment"
    ],
    github: "https://github.com/MrZiaUrRehman786",
    demo: ""
  }
];

const skillGroups = [
  {
    number: "01",
    name: "Web Development",
    description: "Modern frontend interfaces and scalable RESTful backend services.",
    items: ["React", "JavaScript (ES6+)", "Node.js", "Express", "Tailwind CSS", "HTML5 / CSS3"]
  },
  {
    number: "02",
    name: "AI & Machine Learning",
    description: "Neural networks, predictive modeling, and structured data workflows.",
    items: ["Python", "PyTorch", "Scikit-Learn", "Deep Learning", "Data Analysis", "Prompt Engineering"]
  },
  {
    number: "03",
    name: "Databases & Core CS",
    description: "Relational & NoSQL storage backed by strong algorithmic foundations.",
    items: ["MongoDB", "PostgreSQL", "Data Structures", "Algorithms", "Git / GitHub", "Linux (Ubuntu)"]
  }
];

const certificates = [
  {
    title: "Python for AI and Data Science by IBM",
    issuer: "IBM · Coursera",
    date: "2025",
    image: "/data.png",
    summary:
      "Hands-on foundations in Python programming, data pipelines, NumPy/Pandas analysis, and applied AI workflows.",
    skills: ["Python", "Data Science", "Pandas", "NumPy", "AI Foundations"]
  },
  {
    title: "Deep Learning Models",
    issuer: "DeepLearning.AI · Coursera",
    date: "2025",
    image: "/deep.png",
    summary:
      "Neural network architecture design, training loops, regularization, and PyTorch model optimization.",
    skills: ["Deep Learning", "Neural Networks", "PyTorch", "Model Optimization"]
  }
];

const highlightStats = [
  { value: "BS CS", label: "University of Sargodha (2024–2028)" },
  { value: "2+", label: "Verified AI & Data Science Certs" },
  { value: "Full-Stack", label: "React, Node.js & MongoDB" },
  { value: "AI / ML", label: "Python, PyTorch & Scikit-Learn" }
];

const experienceHighlights = [
  {
    title: "Full-Stack Web & AI Developer",
    subtitle: "Personal & Academic Projects · Architected responsive React + Node.js apps with REST APIs.",
    tag: "2024 — Present"
  },
  {
    title: "Machine Learning & Deep Learning Workflows",
    subtitle: "Trained and evaluated deep learning and predictive ML models using Python and PyTorch.",
    tag: "AI / ML"
  },
  {
    title: "Bachelor of Science in Computer Science",
    subtitle: "University of Sargodha · Core focus on DSA, Artificial Intelligence, OS, and Database Systems.",
    tag: "2024 — 2028"
  }
];

function openEmailCompose({ subject, body }) {
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);
  const mailtoUrl = `mailto:${profile.email}?subject=${encodedSubject}&body=${encodedBody}`;
  const webGmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${encodedSubject}&body=${encodedBody}`;

  window.location.href = mailtoUrl;
  setTimeout(() => {
    window.open(webGmailUrl, "_blank", "noopener,noreferrer");
  }, 350);
}

function useReveal(dep) {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
          } else {
            e.target.classList.remove("visible");
          }
        });
      },
      { threshold: 0.06, rootMargin: "-4% 0px -4% 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [dep]);
}

function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const links = [
    ["Projects", "projects"],
    ["Skills", "skills"],
    ["Certificates", "certificates"],
    ["Education", "education"],
    ["About", "about"]
  ];

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setOpen(false);
    if (location.pathname !== "/") {
      navigate(`/#${targetId}`);
    } else {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", `/#${targetId}`);
      }
    }
  };

  return (
    <header className="nav-wrap">
      <nav className="nav container">
        <Link
          className="brand brand-logo-link"
          to="/"
          onClick={() => setOpen(false)}
          aria-label="Zia Ur Rehman — Home"
        >
          <ZiaLogo />
        </Link>

        <div className={`nav-links ${open ? "open" : ""}`}>
          {links.map(([label, targetId]) => (
            <a
              key={label}
              href={`/#${targetId}`}
              onClick={(e) => handleNavClick(e, targetId)}
            >
              {label}
            </a>
          ))}
          <a
            className="btn-lime nav-pill"
            href="/#contact"
            onClick={(e) => handleNavClick(e, "contact")}
          >
            Work With Me
          </a>
        </div>

        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
    </header>
  );
}

function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const jumpTo = (e, targetId) => {
    e.preventDefault();
    if (location.pathname !== "/") {
      navigate(`/#${targetId}`);
    } else {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="site-footer">
      <div className="footer-grid-floor" aria-hidden="true" />
      <div className="container footer-content">
        <div className="footer-watermark" aria-hidden="true">
          {profile.brandName}
        </div>

        <div className="footer-columns">
          <div className="footer-brand-col">
            <strong>{profile.brandName}</strong>
            <p>
              {profile.role} in {profile.location}.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="footer-email"
              onClick={(e) => {
                e.preventDefault();
                openEmailCompose({
                  subject: "Project Inquiry — CodeByZia",
                  body: "Hi Zia,\n\nI came across your portfolio and would like to connect.\n\nBest regards,"
                });
              }}
            >
              {profile.email}
            </a>
          </div>

          <div className="footer-nav-col">
            <a href="/#projects" onClick={(e) => jumpTo(e, "projects")}>Projects</a>
            <a href="/#skills" onClick={(e) => jumpTo(e, "skills")}>Skills</a>
            <a href="/#certificates" onClick={(e) => jumpTo(e, "certificates")}>Certificates</a>
            <a href="/#education" onClick={(e) => jumpTo(e, "education")}>Education</a>
            <a href="/#about" onClick={(e) => jumpTo(e, "about")}>About</a>
            <a href="/#contact" onClick={(e) => jumpTo(e, "contact")}>Contact</a>
          </div>

          <div className="footer-social-col">
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={14} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={14} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              onClick={(e) => {
                e.preventDefault();
                openEmailCompose({
                  subject: "Hello Zia — Portfolio Contact",
                  body: "Hi Zia,\n\n"
                });
              }}
            >
              Email <ArrowUpRight size={14} />
            </a>
            <a href={profile.resume} download>
              Resume <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {profile.name}</span>
        </div>
      </div>
    </footer>
  );
}

function Home() {
  const location = useLocation();
  const [activeCertModal, setActiveCertModal] = useState(null);
  const [selectedSkillGroup, setSelectedSkillGroup] = useState("All");
  useReveal(selectedSkillGroup);

  // Contact form state
  const [inquiryType, setInquiryType] = useState("Web project");
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [messageText, setMessageText] = useState("");
  const [formStatus, setFormStatus] = useState("");
  const formRef = useRef(null);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace("#", "");
      const elem = document.getElementById(targetId);
      if (elem) {
        setTimeout(() => {
          elem.scrollIntoView({ behavior: "smooth" });
        }, 60);
      }
    }
  }, [location]);

  const chooseInquiryRoute = (type) => {
    setInquiryType(type);
    setFormStatus("");
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const cleanName = senderName.trim() || "Portfolio Visitor";
    const cleanEmail = senderEmail.trim() || "Not provided";
    const cleanMsg =
      messageText.trim() || "Hi Zia, I would like to discuss a project or collaboration with you.";

    openEmailCompose({
      subject: `[${inquiryType}] Inquiry from ${cleanName}`,
      body: `Name: ${cleanName}\nEmail: ${cleanEmail}\nInquiry Type: ${inquiryType}\n\nMessage:\n${cleanMsg}`
    });

    setFormStatus("Opening your email client with your message pre-filled.");
  };

  const visibleSkillGroups =
    selectedSkillGroup === "All"
      ? skillGroups
      : skillGroups.filter((g) => g.name === selectedSkillGroup);

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container hero-grid-layout">
          <div className="hero-left">
            <h1 className="hero-title">
              <span className="hero-name-solid">{profile.firstName}</span>
              <span className="hero-name-outline">{profile.lastName}</span>
            </h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-bio">{profile.intro}</p>

            <div className="hero-actions">
              <a className="btn-lime" href="#projects">
                View My Work <ArrowRight size={16} />
              </a>
              <a className="btn-dark" href="#contact">
                Work With Me
              </a>
            </div>

            <div className="hero-sublink">
              <span>Hiring or collaborating?</span>{" "}
              <a href={profile.resume} download className="lime-underline-link">
                Download my CV <ArrowRight size={14} />
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="portrait-stage">
              <div className="portrait-wireframe">
                <WireframePolyhedron variant="hero" size={460} />
              </div>

              <div className="portrait-glow" aria-hidden="true" />

              {/* Back orbital rings passing behind portrait */}
              <svg
                className="orbit-ring orbit-back"
                viewBox="0 0 540 300"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="orbitBackGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(99,102,241,0.18)" />
                    <stop offset="50%" stopColor="rgba(0,229,255,0.62)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0.22)" />
                  </linearGradient>
                </defs>
                <ellipse
                  cx="270"
                  cy="152"
                  rx="242"
                  ry="74"
                  stroke="url(#orbitBackGrad)"
                  strokeWidth="2.2"
                  transform="rotate(-11 270 152)"
                />
                <ellipse
                  cx="270"
                  cy="158"
                  rx="218"
                  ry="58"
                  stroke="rgba(129,140,248,0.45)"
                  strokeWidth="1.4"
                  strokeDasharray="6 8"
                  transform="rotate(9 270 158)"
                />
              </svg>

              <div className="portrait-frame">
                <img
                  src={profile.image}
                  alt={profile.name}
                  className="portrait-img"
                  onError={(e) => {
                    if (e.currentTarget.src !== window.location.origin + profile.fallbackImage) {
                      e.currentTarget.src = profile.fallbackImage;
                    }
                  }}
                />
              </div>

              {/* Front glowing orbital arcs + orbiting energy satellites */}
              <svg
                className="orbit-ring orbit-front"
                viewBox="0 0 540 300"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="frontCyanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6366F1" />
                    <stop offset="45%" stopColor="#00E5FF" />
                    <stop offset="100%" stopColor="#E0F7FA" />
                  </linearGradient>
                  <filter id="cyanOrbGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <path
                  id="frontCyanSweep"
                  d="M 32 178 C 122 252, 418 232, 508 124"
                  stroke="url(#frontCyanGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  filter="url(#cyanOrbGlow)"
                />
                <path
                  id="frontWhiteSweep"
                  d="M 58 134 C 165 224, 395 232, 482 172"
                  stroke="rgba(255,255,255,0.82)"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />

                {/* Orbiting bright star satellite */}
                <circle r="5.2" fill="#FFFFFF" filter="url(#cyanOrbGlow)">
                  <animateMotion dur="5.2s" repeatCount="indefinite" rotate="auto">
                    <mpath href="#frontCyanSweep" />
                  </animateMotion>
                </circle>

                {/* Counter-orbiting cyan energy node */}
                <circle r="3.8" fill="#00E5FF" filter="url(#cyanOrbGlow)">
                  <animateMotion dur="6.8s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1">
                    <mpath href="#frontWhiteSweep" />
                  </animateMotion>
                </circle>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* INFINITE MARQUEE STRIP */}
      <div className="marquee-strip" aria-label="Core specialties">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <React.Fragment key={`${item.text}-${idx}`}>
              <span className={item.outlined ? "marquee-outline" : "marquee-solid"}>
                {item.text}
              </span>
              <span className="marquee-star" aria-hidden="true">✦</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      <main>
        {/* SELECTED PROJECTS */}
        <section id="projects" className="section container">
          <div className="section-intro reveal">
            <span className="eyebrow-lime">SELECTED PROJECTS</span>
            <h2>Websites and apps, built end to end</h2>
            <p>
              I designed and built every project here on my own, from the first layout to deployment.
            </p>
          </div>

          <div className="projects-showcase">
            {projects.map((project, index) => (
              <article
                key={project.slug}
                className={`project-showcase-row ${index % 2 === 1 ? "is-reversed" : ""}`}
              >
                <TiltCard
                  as={Link}
                  to={`/projects/${project.slug}`}
                  maxTilt={7}
                  className={`project-mockup-wrap reveal ${
                    index % 2 === 1 ? "reveal-from-right" : "reveal-from-left"
                  }`}
                >
                  <div className="mockup-browser-bar">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="mockup-media">
                    <img src={project.image} alt={project.title} />
                  </div>
                </TiltCard>

                <TiltCard
                  maxTilt={6}
                  className={`project-info-card reveal ${
                    index % 2 === 1 ? "reveal-from-left" : "reveal-from-right"
                  }`}
                  style={{ "--delay": "110ms" }}
                >
                  <div className="project-number">{project.number}</div>
                  <div className="project-meta-cat">{project.category}</div>
                  <h3>{project.title}</h3>
                  <p className="project-desc">{project.summary}</p>

                  <div className="pill-tags">
                    {project.tags.slice(0, 5).map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="project-card-footer">
                    <span className="built-by">Designed and built by {profile.name}</span>
                    <div className="project-card-actions">
                      <Link className="btn-lime btn-sm" to={`/projects/${project.slug}`}>
                        View Case Study <ArrowUpRight size={15} />
                      </Link>
                      <a
                        className="btn-dark btn-sm"
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                      >
                        GitHub <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </article>
            ))}
          </div>
        </section>

        {/* TECHNICAL TOOLKIT / SKILLS */}
        <section id="skills" className="section container">
          <div className="section-intro reveal">
            <span className="eyebrow-lime">TECHNICAL TOOLKIT</span>
            <h2>Engineering across the full stack &amp; AI</h2>
            <p>
              Core languages, frameworks, and tools I use to ship production web apps and train machine learning models.
            </p>
          </div>

          <div className="topic-chips reveal">
            {["All", ...skillGroups.map((g) => g.name)].map((cat) => (
              <button
                key={cat}
                type="button"
                className={`topic-chip ${selectedSkillGroup === cat ? "active" : ""}`}
                onClick={() => setSelectedSkillGroup(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="skills-cards-grid">
            {visibleSkillGroups.map((group, idx) => (
              <TiltCard
                key={group.name}
                maxTilt={8}
                className="dark-card skill-feature-card reveal reveal-tilt-up"
                style={{ "--delay": `${idx * 90}ms` }}
              >
                <div className="card-outline-num">{group.number}</div>
                <h3>{group.name}</h3>
                <p className="card-muted-copy">{group.description}</p>
                <div className="pill-tags">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* CERTIFICATIONS SHOWCASE */}
        <section id="certificates" className="section container">
          <div className="section-intro reveal">
            <span className="eyebrow-lime">CERTIFICATIONS &amp; TRAINING</span>
            <h2>Verified credentials in AI &amp; Data Science</h2>
            <p>
              Structured industry certifications backing my hands-on work in Python, data science, and deep learning.
            </p>
          </div>

          <div className="certs-showcase-grid">
            {certificates.map((cert, idx) => (
              <TiltCard
                as="article"
                key={cert.title}
                maxTilt={7}
                className="cert-visual-card reveal reveal-tilt-up"
                style={{ "--delay": `${idx * 110}ms` }}
              >
                <div
                  className="cert-thumb-wrap"
                  onClick={() => setActiveCertModal(cert)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && setActiveCertModal(cert)}
                >
                  <img src={cert.image} alt={cert.title} />
                </div>
                <div className="cert-card-body">
                  <span className="cert-issuer-lime">
                    {cert.issuer} · {cert.date}
                  </span>
                  <h3>{cert.title}</h3>
                  <p>{cert.summary}</p>
                  <div className="pill-tags">
                    {cert.skills.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="lime-link-btn"
                    onClick={() => setActiveCertModal(cert)}
                  >
                    View Credential <ArrowUpRight size={15} />
                  </button>
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* EDUCATION & EXPERIENCE (PARTNERSHIP / STATS + MILESTONE ROWS STYLE) */}
        <section id="education" className="section container">
          <div className="stats-split-layout reveal">
            <div className="stats-split-left">
              <span className="eyebrow-lime">EDUCATION &amp; EXPERIENCE</span>
              <h2>CS foundations, applied in real systems</h2>
              <p>
                Currently pursuing a Bachelor of Science in Computer Science at the University of
                Sargodha (2024 — 2028), turning theory into full-stack applications and deep learning pipelines.
              </p>

              <div className="pill-tags">
                <span>Data Structures &amp; Algorithms</span>
                <span>Artificial Intelligence</span>
                <span>Operating Systems</span>
                <span>Database Systems</span>
              </div>

              <div className="hero-actions">
                <a className="btn-lime" href={profile.resume} download>
                  Download Resume <ArrowRight size={16} />
                </a>
                <a
                  className="btn-dark"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  Explore GitHub
                </a>
              </div>
            </div>

            <div className="stats-split-right">
              <div className="lime-stats-grid">
                {highlightStats.map((stat) => (
                  <div key={stat.value} className="lime-stat-item">
                    <div className="lime-stat-value">{stat.value}</div>
                    <div className="lime-stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
              <p className="stats-footnote">
                Focused on full-stack web architecture, machine learning models, and algorithmic problem solving.
              </p>
            </div>
          </div>

          <div className="milestone-list reveal">
            {experienceHighlights.map((item) => (
              <div key={item.title} className="milestone-row">
                <div className="milestone-text">
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                </div>
                <span className="milestone-badge">{item.tag}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT SECTION (WITH FLOATING 3D LIME CRYSTAL + FIND ME CARD) */}
        <section id="about" className="section container">
          <div className="about-split-layout reveal">
            <div className="about-left">
              <span className="eyebrow-lime">ABOUT</span>
              <h2>Developer first, AI engineer alongside</h2>
              <p>
                I&apos;m {profile.name}, a web developer and AI/ML engineer based in {profile.location}.
                I&apos;m studying BS Computer Science at the University of Sargodha.
              </p>
              <p>
                I build full-stack web applications from scratch, start to finish. I also train and
                evaluate machine learning and deep learning models using Python and PyTorch, turning
                complex data pipelines into fast, clean user experiences.
              </p>
              <p>
                I&apos;m open to full-stack web projects, AI/ML internships, and technical
                collaborations for teams in Pakistan and abroad.
              </p>
            </div>

            <div className="about-right">
              <div className="crystal-stage">
                <WireframePolyhedron variant="crystal" size={230} />
              </div>

              <TiltCard maxTilt={6} className="dark-card find-me-card">
                <h3>Find me</h3>
                <div className="find-me-list">
                  <a href={profile.github} target="_blank" rel="noreferrer" className="find-me-row">
                    <span className="find-me-platform">GitHub</span>
                    <span className="find-me-handle">{profile.githubHandle}</span>
                    <ArrowUpRight size={15} className="find-me-arrow" />
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="find-me-row">
                    <span className="find-me-platform">LinkedIn</span>
                    <span className="find-me-handle">{profile.linkedinHandle}</span>
                    <ArrowUpRight size={15} className="find-me-arrow" />
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="find-me-row"
                    onClick={(e) => {
                      e.preventDefault();
                      openEmailCompose({
                        subject: "Hello Zia — Portfolio Contact",
                        body: "Hi Zia,\n\n"
                      });
                    }}
                  >
                    <span className="find-me-platform">Email</span>
                    <span className="find-me-handle">{profile.email}</span>
                    <ArrowUpRight size={15} className="find-me-arrow" />
                  </a>
                  <a href={profile.resume} download className="find-me-row">
                    <span className="find-me-platform">Resume</span>
                    <span className="find-me-handle">Download CV (PDF)</span>
                    <Download size={15} className="find-me-arrow" />
                  </a>
                </div>
              </TiltCard>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="section container">
          <div className="section-intro reveal">
            <span className="eyebrow-lime">CONTACT</span>
            <h2>Tell me what you need</h2>
            <p>
              Pick the route that fits and the message form below opens with the right inquiry type.
              Prefer email? Write to{" "}
              <a
                href={`mailto:${profile.email}`}
                className="inline-email-link"
                onClick={(e) => {
                  e.preventDefault();
                  openEmailCompose({
                    subject: "Project Inquiry — CodeByZia",
                    body: "Hi Zia,\n\n"
                  });
                }}
              >
                {profile.email}
              </a>
              .
            </p>
          </div>

          <div className="contact-routes-grid">
            <TiltCard maxTilt={7} className="dark-card contact-route-card reveal reveal-from-left">
              <h3>Web &amp; full-stack projects</h3>
              <p>
                A new website, full-stack web app, or UI redesign. Tell me about the product, the
                pages or APIs you need, and your timeline.
              </p>
              <div className="route-actions">
                <button
                  type="button"
                  className="btn-lime btn-sm"
                  onClick={() => chooseInquiryRoute("Web project")}
                >
                  Start a web project <ArrowRight size={15} />
                </button>
              </div>
            </TiltCard>

            <TiltCard
              maxTilt={7}
              className="dark-card contact-route-card reveal reveal-from-right"
              style={{ "--delay": "100ms" }}
            >
              <h3>AI / ML &amp; collaborations</h3>
              <p>
                Machine learning pipelines, deep learning models, internships, or engineering
                collaborations. Share the scope and what we&apos;re building.
              </p>
              <div className="route-actions">
                <button
                  type="button"
                  className="btn-lime btn-sm"
                  onClick={() => chooseInquiryRoute("AI / ML project")}
                >
                  Discuss AI / ML work <ArrowRight size={15} />
                </button>
                <a className="btn-dark btn-sm" href={profile.resume} download>
                  Download CV
                </a>
              </div>
            </TiltCard>
          </div>

          <div ref={formRef} className="dark-card contact-form-card reveal">
            <h3>Or send a message from here</h3>
            <form onSubmit={handleFormSubmit} className="contact-form">
              <div className="form-row-3">
                <label className="form-field">
                  <span>Inquiry type</span>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                  >
                    <option value="Web project">Web project</option>
                    <option value="AI / ML project">AI / ML project</option>
                    <option value="Internship / Role">Internship / Role</option>
                    <option value="General collaboration">General collaboration</option>
                  </select>
                </label>

                <label className="form-field">
                  <span>Your name</span>
                  <input
                    type="text"
                    placeholder="Alex Morgan"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    required
                  />
                </label>

                <label className="form-field">
                  <span>Email address</span>
                  <input
                    type="email"
                    placeholder="alex@company.com"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    required
                  />
                </label>
              </div>

              <label className="form-field">
                <span>Message</span>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project, timeline, or opportunity..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  required
                />
              </label>

              <div className="form-footer">
                <button type="submit" className="btn-lime">
                  Send message
                </button>
                {formStatus && <span className="form-status-msg">{formStatus}</span>}
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* CERTIFICATE LIGHTBOX MODAL */}
      {activeCertModal && (
        <div className="modal-backdrop" onClick={() => setActiveCertModal(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3>{activeCertModal.title}</h3>
                <p>
                  {activeCertModal.issuer} · {activeCertModal.date}
                </p>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setActiveCertModal(null)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>
            <div className="modal-image-wrap">
              <img src={activeCertModal.image} alt={activeCertModal.title} />
            </div>
            <div className="modal-footer">
              <a
                href={activeCertModal.image}
                target="_blank"
                rel="noreferrer"
                className="btn-lime btn-sm"
              >
                Open Original Image <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

function Projects() {
  useReveal();
  return (
    <div className="subpage">
      <div className="container subpage-head">
        <span className="eyebrow-lime">ALL PROJECTS</span>
        <h1>Engineered applications &amp; systems.</h1>
        <p>A showcase of full-stack web projects, AI-assisted tools, and responsive interfaces.</p>
      </div>
      <div className="container projects-showcase">
        {projects.map((project, index) => (
          <article
            key={project.slug}
            className={`project-showcase-row reveal ${index % 2 === 1 ? "is-reversed" : ""}`}
          >
            <Link to={`/projects/${project.slug}`} className="project-mockup-wrap">
              <div className="mockup-browser-bar">
                <span />
                <span />
                <span />
              </div>
              <div className="mockup-media">
                <img src={project.image} alt={project.title} />
              </div>
            </Link>
            <div className="project-info-card">
              <div className="project-number">{project.number}</div>
              <div className="project-meta-cat">{project.category}</div>
              <h3>{project.title}</h3>
              <p className="project-desc">{project.summary}</p>
              <div className="pill-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="project-card-footer">
                <span className="built-by">Designed and built by {profile.name}</span>
                <div className="project-card-actions">
                  <Link className="btn-lime btn-sm" to={`/projects/${project.slug}`}>
                    View Case Study <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      <Footer />
    </div>
  );
}

function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  useReveal();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="subpage">
        <div className="container not-found">
          <h1>Project not found.</h1>
          <Link className="btn-lime btn-sm" to="/">
            Back to home
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="subpage">
      <div className="container project-detail">
        <Link className="back-link" to="/#projects">
          ← Back to selected projects
        </Link>
        <div className="detail-meta-row">
          <span className="eyebrow-lime">{project.category}</span>
        </div>
        <h1>{project.title}</h1>
        <p className="detail-summary">{project.description}</p>

        <div className="hero-actions">
          <a
            className="btn-lime"
            href={project.github}
            target="_blank"
            rel="noreferrer"
          >
            View on GitHub <Github size={16} />
          </a>
          <Link className="btn-dark" to="/#contact">
            Start a similar project
          </Link>
        </div>

        <div className="detail-hero-frame reveal">
          <div className="mockup-browser-bar">
            <span />
            <span />
            <span />
          </div>
          <img src={project.image} alt={project.title} />
        </div>

        <div className="detail-grid">
          <div className="detail-main">
            <h2>Architecture</h2>
            <div className="architecture">
              {project.architecture.map((step, i) => (
                <React.Fragment key={step}>
                  <div className="arch-step">
                    <span>0{i + 1}</span>
                    {step}
                  </div>
                  {i < project.architecture.length - 1 && (
                    <ChevronRight className="arch-arrow" size={16} />
                  )}
                </React.Fragment>
              ))}
            </div>

            <h2>Key Capabilities</h2>
            <div className="capabilities">
              {project.metrics.map((m) => (
                <div key={m}>
                  <CheckCircle2 size={17} />
                  {m}
                </div>
              ))}
            </div>

            <h2>Technologies</h2>
            <div className="pill-tags">
              {project.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>

          <aside className="detail-side">
            <div className="dark-card side-card">
              <span>PROJECT STATUS</span>
              <strong>Active / Complete</strong>
            </div>
            <div className="dark-card side-card">
              <span>ROLE</span>
              <strong>{profile.role}</strong>
            </div>
            <div className="dark-card side-card">
              <span>BUILT BY</span>
              <strong>{profile.name}</strong>
            </div>
          </aside>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <div className="app-shell">
      <StarfieldCanvas />
      <div className="app-layer">
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
