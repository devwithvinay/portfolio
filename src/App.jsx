import { FaCss3Alt } from "react-icons/fa";
import profileDark from "./assets/profile-dark.jpg";
import profileLight from "./assets/profile-light.jpg";
import { useEffect, useMemo, useState } from "react";
import { Typewriter } from "react-simple-typewriter";
import { FileText } from "lucide-react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
  Twitter,
  X,
} from "lucide-react";
import GitHubCalendar from "react-github-calendar";
import {
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

const skills = [
  { group: "Frontend", name: "HTML", icon: SiHtml5 },
  { group: "Frontend", name: "CSS", icon: FaCss3Alt },
  { group: "Frontend", name: "JavaScript", icon: SiJavascript },
  { group: "Frontend", name: "TypeScript", icon: SiTypescript },
  { group: "Frontend", name: "React", icon: SiReact },
  { group: "Frontend", name: "Next.js", icon: SiNextdotjs },
  { group: "Frontend", name: "Tailwind CSS", icon: SiTailwindcss },

  { group: "Backend", name: "Node.js", icon: SiNodedotjs },
  { group: "Backend", name: "Express.js", icon: SiExpress },

  { group: "Database", name: "MongoDB", icon: SiMongodb },
  { group: "Database", name: "PostgreSQL", icon: SiPostgresql },

  { group: "Tools", name: "Git", icon: SiGit },
  { group: "Tools", name: "GitHub", icon: SiGithub },
  { group: "Tools", name: "Postman", icon: SiPostman },
  { group: "Tools", name: "Docker", icon: SiDocker },
  { group: "Tools", name: "Vercel", icon: SiVercel },
  { group: "Tools", name: "Figma", icon: SiFigma },
];

const projects = [
  {
    name: "DevTrack",
    description:
      "A MERN study tracker with Pomodoro, stopwatch, sessions, streaks, roadmap, leaderboard and activity history.",
    stack: "React · Node.js · Express · MongoDB",
    href: "https://github.com/devwithvinay/devtrack.git#",
  },
  {
    name: "Yatra Buddy",
    description:
      "A responsive travel website for exploring destinations through a simple and modern interface.",
    stack: "React · Vite · CSS",
    href: "https://devwithvinay.github.io/yatra-buddy/",
  },
  {
    name: "Boardify",
    description:
      "A Kanban task manager with drag and drop, priorities, filters, theme switching and local storage.",
    stack: "React · Drag & Drop · LocalStorage",
    href: "https://devwithvinay.github.io/kanban-board/",
  },
];

export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("portfolio-theme") || "light",
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const filteredSkills = useMemo(
    () =>
      filter === "All"
        ? skills
        : skills.filter((skill) => skill.group === filter),
    [filter],
  );

  return (
    <main>
      <header className="site-header">
        <nav className="container navbar">
          <a href="#home" className="brand">
            VK
          </a>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              about
            </a>
            <a href="#skills" onClick={() => setMenuOpen(false)}>
              skills
            </a>
            <a href="#projects" onClick={() => setMenuOpen(false)}>
              projects
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              contact
            </a>
          </div>

          <div className="nav-actions">
            <button
              className="icon-button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle color theme"
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <button
              className="icon-button menu-button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Open menu"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      <div className="container page">
        <section className="profile-section" id="home">
          <div className="profile-photo">
            <img
              src={theme === "dark" ? profileDark : profileLight}
              alt="Vinay Kumar"
            />
          </div>

          <h1>Vinay Kumar</h1>
          <p className="role">
            <Typewriter
              words={[
                "Full-Stack Developer",
                "Open Source Learner",
                "Backend Engineer",
                "Problem Solver",
              ]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={80}
              deleteSpeed={50}
              delaySpeed={1800}
            />
          </p>
          <p className="intro">
            I build responsive web applications and reliable backend systems
            using JavaScript, React, Node.js, Express and MongoDB.
          </p>

          <div className="social-links">
            <a
              href="https://github.com/devwithvinay"
              target="_blank"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a href="https://x.com/vinayverse_" target="_blank" aria-label="X">
              <Twitter size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/vinay-kumar-38357233a/"
              target="_blank"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a href="mailto:krvinay785@gmail.com" aria-label="Email">
              <Mail size={18} />
            </a>
          </div>

          <div className="mini-stats">
            <span>
              <Github size={14} /> github.com/devwithvinay
            </span>
            <span>Open to junior full-stack opportunities</span>
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-header">
            <span>ABOUT</span>
          </div>
          <p className="section-description">
            I enjoy turning ideas into clear, usable products. I am currently
            focused on MERN stack development, DSA and building projects that
            improve my problem-solving and software engineering skills.
          </p>
        </section>

        <section className="section">
          <div className="section-header">
            <span>ACTIVITY</span>
          </div>
          <p className="section-description">
            GitHub contributions over the last year.
          </p>
          <div className="calendar-card">
            <GitHubCalendar
              username="devwithvinay"
              blockSize={10}
              blockMargin={4}
              fontSize={12}
              colorScheme={theme}
              theme={{
                light: ["#eeeeee", "#cccccc", "#999999", "#555555", "#111111"],
                dark: ["#161616", "#333333", "#666666", "#aaaaaa", "#f5f5f5"],
              }}
            />
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="skills-title-row">
            <div>
              <h2 className="skills-title">Skills & Technologies</h2>
              <span className="skills-number">
                ({String(filteredSkills.length).padStart(2, "0")})
              </span>
            </div>
            <span className="skills-dot">•</span>
          </div>

          <div className="skills-divider" />

          <div className="skills-controls">
            <div className="filters">
              {["All", "Frontend", "Backend", "Database", "Tools"].map(
                (item) => (
                  <button
                    key={item}
                    className={filter === item ? "filter active" : "filter"}
                    onClick={() => setFilter(item)}
                  >
                    {item}
                  </button>
                ),
              )}
            </div>
            {/* <span className="filter-hint">( click to filter )</span> */}
          </div>

          <div className="skills-grid">
            {filteredSkills.map(({ name, icon: Icon }) => (
              <div className="skill-card" key={name}>
                <span className="skill-icon">
                  <Icon size={16} />
                </span>
                <span>{name}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-header">
            <span>PROJECTS</span>
          </div>
          <p className="section-description">
            Some of the products I have been building.
          </p>

          <div className="project-list">
            {projects.map((project) => (
              <a
                className="project-card"
                href={project.href}
                key={project.name}
              >
                <div>
                  <h2>{project.name}</h2>
                  <p>{project.description}</p>
                  <span>{project.stack}</span>
                </div>
                <ArrowUpRight size={18} />
              </a>
            ))}
          </div>
        </section>

        <hr className="section-divider" />

        <section className="contact-section" id="contact">
          <span className="contact-tag">CONTACT</span>

          <div className="contact-card">
            <div className="contact-left">
              <h2>
                <br />
                Let's work together.
              </h2>

              <p className="contact-description">
                Whether it's a startup, an open-source project, freelance work,
                or your next big idea, I'd love to collaborate.
              </p>

              {/* <a href="mailto:krvinay785@gmail.com" className="contact-email">
                krvinay785@gmail.com
              </a> */}
            </div>

            <div className="contact-right">
              <a
                href="https://github.com/devwithvinay"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={18} />
                GitHub
                <ArrowUpRight size={15} />
              </a>

              <a
                href="https://www.linkedin.com/in/vinay-kumar-38357233a/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={18} />
                LinkedIn
                <ArrowUpRight size={15} />
              </a>

              <a
                href="https://x.com/vinayverse_"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter size={18} />
                X
                <ArrowUpRight size={15} />
              </a>

              <a href="/resume.pdf">
                <FileText size={18} />
                Resume
                <ArrowUpRight size={15} />
              </a>

              <a href="mailto:krvinay785@gmail.com">
                <Mail size={18} />
                Mail
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </section>

        <footer>
          <div className="social-links">
            <a href="https://github.com/devwithvinay" target="_blank">
              <Github size={17} />
            </a>
            <a href="https://x.com/vinayverse_" target="_blank">
              <Twitter size={17} />
            </a>
            <a
              href="https://www.linkedin.com/in/vinay-kumar-38357233a/"
              target="_blank"
            >
              <Linkedin size={17} />
            </a>
            <a href="mailto:krvinay785@gmail.com">
              <Mail size={17} />
            </a>
          </div>
          <span>© 2026 Vinay Kumar</span>
        </footer>
      </div>
    </main>
  );
}
