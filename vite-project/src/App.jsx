
import { useEffect, useState } from 'react'
import { TypingAnimation } from "@/components/ui/typing-animation"
import { motion, useReducedMotion } from 'framer-motion'

import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  Check,
  Code2,
  Container,
  Database,
  Download,
  Mail,
  MapPin,
  Menu,
  Phone,
  Server,
  ShieldCheck,
  Workflow,
  X,
} from 'lucide-react'

import {
  FaGithub,
  FaLinkedin,
} from 'react-icons/fa'

import DeveloperBadge from './components/DeveloperBadge.jsx'


// NAVIGATION

const navigation = [
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
]


// TECHNICAL SKILLS FROM RESUME

const skillGroups = [
  {
    title: 'Frontend',
    icon: Code2,
    description: 'Building responsive, user-facing web interfaces.',
    skills: [
      'React',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
    ],
  },

  {
    title: 'Backend',
    icon: Server,
    description: 'Creating server-side application logic and APIs.',
    skills: [
      'Node.js',
      'Express.js',
      'RESTful APIs',
    ],
  },

  {
    title: 'Database',
    icon: Database,
    description: 'Working with relational data and application queries.',
    skills: [
      'MySQL',
      'mysql2',
    ],
  },

  {
    title: 'Tools & Practices',
    icon: Workflow,
    description: 'Development workflow, architecture, and application security.',
    skills: [
      'Docker',
      'Docker Compose',
      'Git',
      'VS Code',
      'Thunder Client',
      'Nodemon',
      'MVC Architecture',
      'Bcrypt',
    ],
  },
]


// AUTODIDACT.IO FEATURES

const workflowItems = [
  'User registration and secure login authentication',
  'Quiz creation, fetching, and management workflows',
  'React frontend connected to a Node.js / Express REST API',
  'Relational data storage with MySQL and mysql2',
]


// PROJECT ARCHITECTURE

const architectureItems = [
  {
    label: 'Architecture',
    value: 'Model–View–Controller',
  },
  {
    label: 'API',
    value: 'Node.js + Express.js',
  },
  {
    label: 'Data',
    value: 'MySQL + mysql2',
  },
  {
    label: 'Environment',
    value: 'Docker + Compose',
  },
]


// REUSABLE SECTION HEADING

function SectionHeading({
  eyebrow,
  title,
  description,
}) {
  return (
    <div className="section-heading">

      <span className="eyebrow">
        {eyebrow}
      </span>

      <h2>{title}</h2>

      {description && (
        <p>{description}</p>
      )}

    </div>
  )
}


// MAIN APP

function App() {
  const [activeSection, setActiveSection] = useState('projects')
  const [menuOpen, setMenuOpen] = useState(false)

  const reduceMotion = useReducedMotion()


  // TRACK ACTIVE SECTION WHILE SCROLLING

  useEffect(() => {
    const sectionElements = navigation
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          )

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: [0, 0.15, 0.4, 0.7],
      }
    )

    sectionElements.forEach((section) => {
      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])


  // NAVIGATION CLICK

  const handleNavClick = (id) => {
    setMenuOpen(false)
    setActiveSection(id)

    document.getElementById(id)?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }


  // SCROLL ANIMATION

  const reveal = reduceMotion
    ? {}
    : {
        initial: {
          opacity: 0,
          y: 24,
        },

        whileInView: {
          opacity: 1,
          y: 0,
        },

        viewport: {
          once: true,
          amount: 0.16,
        },

        transition: {
          duration: 0.65,
          ease: [0.22, 1, 0.36, 1],
        },
      }


  return (
    <div className="site-shell bg-obsidian text-sand">

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />


      {/* NAVBAR */}

      <header className="site-header">

        <div className="nav-wrap">

          <a
            className="brand-mark"
            href="#top"
            aria-label="Joshuel Dinong home"
          >
            <span>J</span>D<span className="brand-dot">.</span>
          </a>


          {/* MOBILE MENU */}

          <button
            type="button"
            className="mobile-menu-button"
            aria-label={
              menuOpen
                ? 'Close navigation'
                : 'Open navigation'
            }
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X size={20} />
            ) : (
              <Menu size={20} />
            )}
          </button>


          {/* NAVIGATION LINKS */}

          <nav
            className={`main-nav ${menuOpen ? 'is-open' : ''}`}
            aria-label="Main navigation"
          >

            {navigation.map((item) => (
              <button
                type="button"
                key={item.id}
                className={`nav-link ${
                  activeSection === item.id
                    ? 'is-active'
                    : ''
                }`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </button>
            ))}


            <a
              className="nav-contact"
              href="mailto:jdinong38@gmail.com"
            >
              Let's talk
              <ArrowUpRight size={14} />
            </a>

          </nav>

        </div>

      </header>


      <main id="top">


        {/* HERO SECTION */}

        <section className="hero-section page-container">


          {/* LEFT COLUMN */}

          <motion.div
            className="hero-copy"

            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 22,
                  }
            }

            animate={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              duration: 0.75,
              ease: 'easeOut',
            }}
          >

            <div className="availability-line">

              <span className="availability-dot" />

              <span>
                JUNIOR WEB DEVELOPER
              </span>

              <span className="availability-divider">
                /
              </span>

              <span className="availability-location">
                CABUYAO, LAGUNA
              </span>

            </div>


            <h1>
              Building useful
              <br />
              digital experiences
              <br />
              <TypingAnimation words={["Design", "Build", "Sleep", "Repeat"]} loop />
            </h1>


            <p className="hero-intro">
              I'm <strong>Joshuel Dinong</strong>, an aspiring
              Junior Web Developer with hands-on experience
              building full-stack web applications using React,
              Node.js, Express, and MySQL. I enjoy turning ideas
              into efficient, user-centered solutions.
            </p>


            {/* HERO BUTTONS */}

            <div className="hero-actions">

              <a
                className="button button-primary"
                href="#projects"
              >
                View projects
                <ArrowDownRight size={17} />
              </a>


              <a
                className="button button-secondary"
                href="/resume.pdf"
                download="Joshuel-Dinong-Resume.pdf"
              >
                <Download size={16} />
                Resume / CV
              </a>

            </div>


            {/* SOCIAL LINKS */}

            <div className="hero-meta">

              <a
                href="https://github.com/kyroijijadas"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub size={16} />
                GitHub
                <ArrowUpRight size={12} />
              </a>


              <a
                href="https://www.linkedin.com/in/dinong-joshuel-m-461511449/"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin size={16} />
                LinkedIn
                <ArrowUpRight size={12} />
              </a>

            </div>

          </motion.div>



          {/* RIGHT COLUMN / 3D BADGE */}

          <motion.div
            className="hero-visual"

            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    scale: 0.96,
                  }
            }

            animate={{
              opacity: 1,
              scale: 1,
            }}

            transition={{
              duration: 0.9,
              delay: 0.12,
              ease: 'easeOut',
            }}
          >

            <div className="visual-label visual-label-top">

              <span className="visual-label-dot" />

              INTERACTIVE ID / 001

            </div>


            <DeveloperBadge />


            <div className="visual-caption">
              <span>DESIGNED TO BUILD</span>
              <span className="caption-line" />
              <span>BUILT TO LEARN</span>
            </div>


            <div className="visual-coordinate">
              14°16'N&nbsp; 121°07'E
            </div>

          </motion.div>



          {/* SCROLL INDICATOR */}

          <a
            className="scroll-cue"
            href="#projects"
            aria-label="Scroll to projects"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={15} />
          </a>

        </section>



        {/* PROJECTS SECTION */}

        <section
          id="projects"
          className="section-block page-container"
        >

          <SectionHeading
            eyebrow="01 / SELECTED WORK"
            title="Built with purpose."
            description="A closer look at a full-stack project built around practical learning workflows."
          />


          <div className="project-grid">


            {/* FEATURED PROJECT */}

            <motion.article
              className="project-card featured-project"
              {...reveal}
            >

              {/* PROJECT PREVIEW */}

              <div
                className="project-preview"
                aria-label="Decorative Autodidact quiz platform interface preview"
              >

                <div className="preview-topbar">

                  <div className="preview-brand">
                    <span />
                    autodidact.io
                  </div>


                  <div className="preview-window-controls">
                    <i />
                    <i />
                    <i />
                  </div>

                </div>



                <div className="preview-body">


                  {/* SIDEBAR */}

                  <div className="preview-sidebar">

                    <div className="preview-avatar">
                      A
                    </div>

                    <span className="preview-side-active">
                      Overview
                    </span>

                    <span>My quizzes</span>
                    <span>Collections</span>
                    <span>Settings</span>

                  </div>



                  {/* DASHBOARD CONTENT */}

                  <div className="preview-main">

                    <div className="preview-welcome">

                      <span className="preview-kicker">
                        LEARNING WORKSPACE
                      </span>

                      <strong>
                        Your next idea starts here.
                      </strong>

                      <span>
                        Create, organize, and manage quizzes.
                      </span>

                    </div>



                    <div className="preview-stat-row">

                      <div className="preview-stat">

                        <small>QUIZ WORKSPACE</small>

                        <b>Organized</b>

                        <span>Manage your content</span>

                      </div>


                      <div className="preview-stat preview-stat-accent">

                        <small>YOUR WORKFLOW</small>

                        <b>Build & learn</b>

                        <span>One place for quizzes</span>

                      </div>

                    </div>



                    <div className="preview-list">

                      <div className="preview-list-heading">
                        <b>Recent activity</b>
                        <span>Workspace</span>
                      </div>


                      <div className="preview-list-line">
                        <i />
                        Quiz management
                        <span>Ready</span>
                      </div>


                      <div className="preview-list-line">
                        <i />
                        Learning content
                        <span>Organized</span>
                      </div>

                    </div>

                  </div>

                </div>



                <div className="preview-overlay-label">
                  PROJECT INTERFACE STUDY
                </div>

              </div>



              {/* PROJECT INFORMATION */}

              <div className="project-content">

                <div className="project-title-row">

                  <div>

                    <span className="project-index">
                      01 — FULL-STACK WEB APPLICATION
                    </span>

                    <h3>Autodidact.io</h3>

                  </div>


                  <span className="project-type">
                    Featured project
                  </span>

                </div>


                <p>
                  An educational quiz platform with user registration,
                  secure login, and workflows for creating, fetching,
                  and managing quizzes. Built with an MVC structure
                  and a React frontend connected to a REST API.
                </p>


                <div className="tag-row">

                  {[
                    'React',
                    'Node.js',
                    'Express.js',
                    'MySQL',
                    'Docker',
                    'Bcrypt',
                  ].map((tag) => (
                    <span
                      className="skill-tag"
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}

                </div>

              </div>

            </motion.article>



            {/* WORKFLOW CARD */}

            <motion.article
              className="project-detail-card"
              {...reveal}
            >

              <div className="detail-card-top">
                <span>BUILD / 01</span>
                <Braces size={18} />
              </div>


              <h3>Product workflow</h3>


              <p>
                Core capabilities implemented in the application.
              </p>


              <ul className="workflow-list">

                {workflowItems.map((item) => (
                  <li key={item}>
                    <Check size={14} />
                    <span>{item}</span>
                  </li>
                ))}

              </ul>

            </motion.article>



            {/* ARCHITECTURE CARD */}

            <motion.article
              className="project-detail-card architecture-card"
              {...reveal}
            >

              <div className="detail-card-top">
                <span>BUILD / 02</span>
                <Container size={18} />
              </div>


              <h3>Architecture & delivery</h3>


              <p>
                How the application is structured and developed.
              </p>


              <div className="architecture-list">

                {architectureItems.map((item) => (
                  <div
                    className="architecture-row"
                    key={item.label}
                  >
                    <span>{item.label}</span>
                    <b>{item.value}</b>
                  </div>
                ))}

              </div>


              <div className="architecture-note">
                <ShieldCheck size={14} />
                Password hashing with Bcrypt
              </div>

            </motion.article>

          </div>

        </section>



        {/* ABOUT SECTION */}

        <section
          id="about"
          className="section-block page-container about-section"
        >

          <SectionHeading
            eyebrow="02 / ABOUT"
            title={'Curious by nature.\nDeveloper by practice.'}
            description="A little about my approach, experience, and the work behind the code."
          />


          <div className="about-grid">


            {/* PERSONAL SUMMARY */}

            <motion.div
              className="about-copy panel-card"
              {...reveal}
            >

              <span className="card-overline">
                THE DEVELOPER
              </span>


              <h3>
                Turning problems into practical digital solutions.
              </h3>


              <p>
                I'm a motivated and detail-oriented aspiring Junior
                Web Developer with a foundation in full-stack web
                technologies, including React, Node.js, and MySQL.
                My project experience includes building containerized
                applications with MVC architecture, RESTful APIs,
                and secure authentication.
              </p>


              <p>
                I value clear problem-solving, organized development
                workflows, and creating solutions that are useful to
                the people who rely on them.
              </p>


              <div className="about-location">
                <MapPin size={15} />
                Cabuyao, Laguna, Philippines
              </div>

            </motion.div>



            {/* EXPERIENCE */}

            <motion.div
              className="experience-card panel-card"
              {...reveal}
            >

              <div className="experience-topline">

                <span className="card-overline">
                  EXPERIENCE / 01
                </span>

                <span className="experience-period">
                  FEB 2026 — SEP 2026
                </span>

              </div>


              <div className="experience-company-mark">
                TNC
              </div>


              <h3>Data Entry Specialist</h3>


              <span className="experience-company">
                TNC Procurement Company
              </span>


              <p>
                Supported procurement operations by accurately
                encoding records, maintaining organized digital
                databases, and helping the team handle routine
                administrative tasks.
              </p>


              <div className="experience-divider" />


              <div className="experience-responsibility">
                <Check size={14} />
                Procurement and inventory record encoding in Microsoft Excel
              </div>


              <div className="experience-responsibility">
                <Check size={14} />
                Digital record organization and data integrity
              </div>

            </motion.div>

          </div>

        </section>



        {/* TECH STACK SECTION */}

        <section
          id="stack"
          className="section-block page-container stack-section"
        >

          <SectionHeading
            eyebrow="03 / TOOLKIT"
            title="Tools I build with."
            description="The technologies and practices listed in my current development toolkit."
          />


          <div className="stack-grid">

            {skillGroups.map((group, index) => {
              const Icon = group.icon

              return (
                <motion.article
                  className="stack-card"
                  key={group.title}
                  {...reveal}
                >

                  <div className="stack-card-heading">

                    <div className="stack-icon">
                      <Icon size={19} />
                    </div>

                    <span>
                      0{index + 1}
                    </span>

                  </div>


                  <h3>{group.title}</h3>


                  <p>{group.description}</p>


                  <div className="stack-tags">

                    {group.skills.map((skill) => (
                      <span key={skill}>
                        {skill}
                      </span>
                    ))}

                  </div>

                </motion.article>
              )
            })}

          </div>

        </section>



        {/* CONTACT SECTION */}

        <section
          id="contact"
          className="contact-section page-container"
        >

          <motion.div
            className="contact-panel"
            {...reveal}
          >

            <div className="contact-orbit contact-orbit-one" />
            <div className="contact-orbit contact-orbit-two" />


            {/* CONTACT INTRO */}

            <div className="contact-content">

              <span className="eyebrow">
                04 / CONTACT
              </span>


              <h2>
                Have a project in mind?
              </h2>


              <p>
                I'm interested in connecting with people and teams
                building thoughtful, useful digital products.
                Let's start a conversation.
              </p>


              <a
                className="button button-primary contact-button"
                href="mailto:jdinong38@gmail.com"
              >
                Get in touch
                <ArrowUpRight size={17} />
              </a>

            </div>



            {/* CONTACT INFORMATION */}

            <div className="contact-details">


              <a href="mailto:jdinong38@gmail.com">
                <Mail size={17} />
                <span>jdinong38@gmail.com</span>
                <ArrowUpRight size={14} />
              </a>


              <a href="tel:+639104795880">
                <Phone size={17} />
                <span>0910 479 5880</span>
                <ArrowUpRight size={14} />
              </a>


              <a
                href="https://github.com/kyroijijadas"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub size={17} />
                <span>GitHub</span>
                <ArrowUpRight size={14} />
              </a>


              <a
                href="https://www.linkedin.com/in/dinong-joshuel-m-461511449/"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin size={17} />
                <span>LinkedIn</span>
                <ArrowUpRight size={14} />
              </a>

            </div>

          </motion.div>

        </section>

      </main>



      {/* FOOTER */}

      <footer className="site-footer page-container">

        <a
          className="footer-brand"
          href="#top"
        >
          JD<span>.</span>
        </a>


        <span>
          Designed & built by Joshuel Dinong
        </span>


        <span>
          © {new Date().getFullYear()} / ALL RIGHTS RESERVED
        </span>

      </footer>

    </div>
  )
}

export default App
