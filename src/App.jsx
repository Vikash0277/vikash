import heroImage from './assets/portfolio-hero.png'
import './App.css'

const portfolioData = {
  profile: {
    name: 'Vikash Prasad',
    role: 'Full Stack Developer',
    location: 'Punjab, India',
    summary:
      'Full Stack Developer with hands-on experience in Go, Node.js, FastAPI, Express.js, React.js, React Native, MongoDB, PostgreSQL, REST APIs, JWT authentication, async programming, AWS, and Docker.',
    contacts: [
      { label: 'Email', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=vikashprasad7099@gmail.com&su=Portfolio%20Inquiry' },
      { label: 'Phone', href: 'tel:+917099500987' },
      { label: 'LinkedIn', href: 'https://linkedin.com/in/vikash0277' },
      { label: 'GitHub', href: 'https://github.com/Vikash0277' },
    ],
  },
  stats: [
    { value: '350+', label: 'DSA problems', detail: 'LeetCode and GeeksforGeeks' },
    { value: '20%', label: 'API speed gain', detail: '250ms to 200ms response time' },
    { value: '15%', label: 'Codebase reduction', detail: 'MVC refactor and cleanup' },
    { value: '4', label: 'Featured builds', detail: 'Backend, mobile, AI, and UI' },
  ],
  skills: [
    {
      group: 'Languages',
      items: ['JavaScript', 'TypeScript', 'Java', 'Python', 'C++', 'Go', 'HTML5', 'CSS3'],
    },
    {
      group: 'Frontend',
      items: ['React.js', 'Next.js', 'Redux', 'React Native', 'Tailwind CSS'],
    },
    {
      group: 'Backend',
      items: ['Node.js', 'Fiber', 'FastAPI', 'Express.js', 'REST APIs', 'JWT', 'MVC', 'Middleware'],
    },
    {
      group: 'Databases',
      items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Qdrant', 'PostGIS', 'Aggregation'],
    },
    {
      group: 'Cloud and Tools',
      items: ['AWS EC2', 'AWS S3', 'Docker', 'CI/CD', 'GitHub Actions', 'Git', 'Postman', 'LLM'],
    },
    {
      group: 'CS Fundamentals',
      items: ['Data Structures', 'Algorithms', 'DBMS', 'OOP', 'Operating Systems', 'Computer Networks'],
    },
  ],
  experience: [
    {
      company: 'VenueMonk',
      role: 'Full Stack Developer Intern',
      period: 'Aug. 2025 - Dec. 2025',
      location: 'Gurugram, India',
      stack: ['React.js', 'React Native', 'Node.js', 'Express.js', 'MongoDB', 'Docker'],
      highlights: [
        'Migrated legacy backend code from ES5 to ES6+, replacing callback logic with Promises and async/await.',
        'Optimized high-traffic REST APIs through better async database query handling, reducing average response time from 250ms to 200ms.',
        'Refactored backend services around MVC architecture, reducing redundant logic and codebase size by 15%.',
        'Built React.js and React Native UI components connected to backend REST APIs with resilient data flow and error handling.',
      ],
    },
  ],
  projects: [
    {
      title: 'Geofencing and Real-Time Vehicle Tracking System',
      stack: ['Go', 'Fiber', 'React', 'Flutter', 'PostgreSQL', 'PostGIS', 'WebSocket'],
      summary:
        'A full-stack vehicle tracking platform with geofence monitoring, live location streams, violation history, and PostgreSQL-backed persistence.',
      points: [
        'Used PostGIS spatial queries for polygon-based entry and exit detection.',
        'Built WebSocket-powered live location updates for dashboard users and mobile GPS clients.',
      ],
      links: [{ label: 'Live', href: 'https://geofencing-frontend-phi.vercel.app/' }],
    },
    {
      title: 'AI RAG Assistant Backend',
      stack: ['Python', 'FastAPI', 'LangChain', 'Qdrant', 'Docker', 'Gemini API'],
      summary:
        'A retrieval-augmented generation backend for document ingestion, chunking, embeddings, semantic retrieval, and question answering.',
      points: [
        'Created REST APIs for document upload, indexing, and LLM-backed responses.',
        'Implemented vector similarity search to improve relevance of generated answers.',
      ],
      links: [{ label: 'GitHub', href: 'https://github.com/Vikash0277/rag-ai-assistent' }],
    },
    {
      title: 'CureIQ Doctor Appointment App',
      stack: ['React Native', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
      summary:
        'A cross-platform mobile appointment app with real-time slot availability, user management, and role-based access control.',
      points: [
        'Built REST APIs for appointment scheduling and user flows.',
        'Implemented JWT authentication for role-specific access.',
      ],
      links: [{ label: 'GitHub', href: 'https://github.com/Vikash0277/doctor-appointment-app/tree/main' }],
    },
    {
      title: 'BeliBeli Fashion E-Commerce UI',
      stack: ['React.js', 'Tailwind CSS'],
      summary:
        'A responsive, mobile-first e-commerce interface with reusable components and optimized React rendering patterns.',
      points: ['Focused on clean product browsing, responsive layout, and component reuse.'],
      links: [{ label: 'Live', href: 'https://ecommerce-sjio.vercel.app/' }],
    },
  ],
  education: [
    {
      school: 'Global Group of Institutes (PTU)',
      degree: 'Bachelor of Technology - Computer Science',
      period: 'Aug. 2022 - May 2026',
      location: 'Punjab, India',
    },
  ],
  achievements: [
    'Solved 350+ DSA problems across LeetCode and GeeksforGeeks.',
    'Built projects spanning geospatial systems, AI retrieval, mobile apps, backend APIs, and responsive commerce UI.',
  ],
  codingProfiles: [
    { label: 'LeetCode', href: 'https://leetcode.com/u/Vikash0277/' },
    { label: 'GeeksforGeeks', href: 'https://www.geeksforgeeks.org/profile/prasadvirrs8' },
  ],
}

function SmartLink({ href, children, className = '' }) {
  const opensNewTab = href.startsWith('http')

  return (
    <a
      className={className}
      href={href}
      target={opensNewTab ? '_blank' : undefined}
      rel={opensNewTab ? 'noreferrer' : undefined}
    >
      {children}
    </a>
  )
}

function SectionHeading({ eyebrow, title, intro }) {
  return (
    <div className="section-heading">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {intro ? <p>{intro}</p> : null}
    </div>
  )
}

function App() {
  const { profile, stats, skills, experience, projects, education, achievements, codingProfiles } = portfolioData

  return (
    <main className="site-shell">
      <header className="topbar" aria-label="Primary navigation">
        <a className="brand" href="#hero" aria-label="Vikash Prasad home">
        
          <strong>Vikash Prasad</strong>
        </a>
        <nav>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero-section" id="hero">
        <div className="hero-copy">
          
          <h1>{profile.name}</h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-summary">{profile.summary}</p>
          <div className="hero-actions" aria-label="Primary actions">
            <a className="button primary" href="#projects">View projects</a>
            <a className="button secondary" href="/Vikash-Prasad-Resume.pdf" target="_blank" rel="noreferrer">Download resume</a>
          </div>
          <div className="contact-strip" aria-label="Contact links">
            {profile.contacts.map((contact) => (
              <SmartLink key={contact.label} href={contact.href}>{contact.label}</SmartLink>
            ))}
          </div>
        </div>

        <div className="hero-visual" aria-label="Engineering systems visualization">
          <img src={heroImage} alt="Geofencing, API, database, vector search, and cloud system visualization" />
          <div className="visual-badge top">Go + React + FastAPI</div>
          <div className="visual-badge bottom">Realtime APIs + Cloud</div>
        </div>
      </section>

      <section className="stats-grid" aria-label="Portfolio highlights">
        {stats.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
            <p>{stat.detail}</p>
          </article>
        ))}
      </section>

      <section className="content-section" id="skills">
        <SectionHeading
          eyebrow="Technical range"
          title="Modern full-stack toolkit"
          intro="Backend systems, frontend products, databases, cloud deployment, and core computer science fundamentals."
        />
        <div className="skills-grid">
          {skills.map((skillGroup) => (
            <article className="skill-card" key={skillGroup.group}>
              <h3>{skillGroup.group}</h3>
              <div className="pill-list">
                {skillGroup.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section" id="experience">
        <SectionHeading
          eyebrow="Experience"
          title="Backend refactors, faster APIs, and connected interfaces"
          intro="Work focused on improving backend maintainability, API performance, and frontend integration."
        />
        {experience.map((job) => (
          <article className="experience-card" key={job.company}>
            <div className="card-head">
              <div>
                <p>{job.role}</p>
                <h3>{job.company}</h3>
              </div>
              <div className="meta-block">
                <span>{job.period}</span>
                <span>{job.location}</span>
              </div>
            </div>
            <div className="pill-list compact">
              {job.stack.map((item) => <span key={item}>{item}</span>)}
            </div>
            <ul className="clean-list">
              {job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          </article>
        ))}
      </section>

      <section className="content-section" id="projects">
        <SectionHeading
          eyebrow="Featured projects"
          title="Applied systems across maps, AI, mobile, and commerce"
          intro="Selected builds from the resume, presented with the problem space and implementation shape."
        />
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-topline">
                <h3>{project.title}</h3>
                <div className="project-links">
                  {project.links.map((link) => (
                    <SmartLink key={link.href} href={link.href}>{link.label}</SmartLink>
                  ))}
                </div>
              </div>
              <p>{project.summary}</p>
              <div className="pill-list compact">
                {project.stack.map((item) => <span key={item}>{item}</span>)}
              </div>
              <ul className="clean-list small">
                {project.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section split-section" id="credentials">
        <div>
          <SectionHeading eyebrow="Education" title="Computer Science foundation" />
          {education.map((item) => (
            <article className="credential-card" key={item.school}>
              <h3>{item.school}</h3>
              <p>{item.degree}</p>
              <span>{item.period}</span>
              <span>{item.location}</span>
            </article>
          ))}
        </div>
        <div>
          <SectionHeading eyebrow="Achievements" title="Consistent problem solving" />
          <article className="credential-card">
            <ul className="clean-list">
              {achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}
            </ul>
            <div className="profile-links">
              {codingProfiles.map((profileLink) => (
                <SmartLink key={profileLink.href} href={profileLink.href}>{profileLink.label}</SmartLink>
              ))}
            </div>
          </article>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Build scalable products with clean APIs and polished interfaces.</h2>
        </div>
        <div className="footer-actions">
          <SmartLink className="button primary" href="https://mail.google.com/mail/?view=cm&fs=1&to=vikashprasad7099@gmail.com&su=Portfolio%20Inquiry">Email Vikash</SmartLink>
          <SmartLink className="button secondary" href="https://github.com/Vikash0277">GitHub profile</SmartLink>
        </div>
      </footer>
    </main>
  )
}

export default App