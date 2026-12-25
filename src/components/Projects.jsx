import SpokenText from './SpokenText'
import './Projects.css'

const PROJECTS = [
  {
    id: '01',
    slot: 'panel-wide',
    title: 'Student Management System',
    subtitle: 'BACKEND // DATABASE',
    description:
      'A production-ready backend system built for managing student records with cloud persistence, fast querying, and strict request validation.',
    tech: ['FastAPI', 'Python', 'MongoDB Atlas', 'Pydantic'],
    features: [
      'FastAPI backend',
      'MongoDB Atlas integration',
      'Full CRUD operations',
      'Search and filtering',
      'Pagination support',
      'API validation & error handling',
    ],
    github: 'https://github.com/Lalith-srinivas/Student-Management-System.git',
    demo: null,
  },
  {
    id: '02',
    slot: 'panel-half',
    title: 'Gesture Studio',
    subtitle: 'COMPUTER VISION // GAMING',
    description:
      'An interactive gesture-controlled gaming experience using real-time computer vision to translate hand movements into game actions.',
    tech: ['Python', 'OpenCV', 'MediaPipe', 'Computer Vision'],
    features: [
      'Real-time hand landmark tracking',
      'Low-latency gesture recognition',
      'Touchless game control',
    ],
    github: 'https://github.com/Lalith-srinivas/Gesture-Studio.git',
    demo: 'https://www.gesturestudio.in',
  },
  {
    id: '03',
    slot: 'panel-half',
    title: 'WebRyza',
    subtitle: 'WEB INITIATIVE // BUSINESS',
    description:
      'A web development initiative focused on designing and building clean, high-converting websites tailored for growing businesses.',
    tech: ['React', 'JavaScript', 'CSS3', 'Responsive UI'],
    features: [
      'Custom business websites',
      'Clean editorial & brand layouts',
      'Mobile-first performance',
    ],
    github: 'https://github.com/Lalith-srinivas/WebRyza.git',
    demo: 'https://www.webryza.in',
  },
  {
    id: '04',
    slot: 'panel-wide',
    title: 'WebWedding',
    subtitle: 'PLATFORM // DIGITAL INVITES',
    description:
      'A digital wedding invitation platform featuring customizable wedding cards, elegant layouts, and effortless event sharing.',
    tech: ['React', 'JavaScript', 'CSS3', 'Custom Cards'],
    features: [
      'Customizable wedding cards',
      'Interactive invite previews',
      'Shareable event details',
    ],
    github: 'https://github.com/Lalith-srinivas/webryza-cards-form.git',
    demo: 'https://cards.webryza.in/',
  },
]

export default function Projects() {
  return (
    <section className="projects-page" id="projects" aria-label="Battle Records">
      <div className="projects-grain" aria-hidden="true" />

      <header className="projects-header" data-reveal="">
        <h2 className="projects-title">BATTLE RECORDS</h2>
        <blockquote className="projects-quote">
          <SpokenText sectionId="projects" clipIndex={0} text="“Ideas are nothing without execution.”" />
        </blockquote>
        <div className="projects-divider" aria-hidden="true">
          <span />
          <svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor">
            <path d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4L12 1Z" />
          </svg>
          <span />
        </div>
      </header>

      {/* Split Layout: 3-Row Manga Project Panels (Left) + Manga Builder Illustration (Right) */}
      <div className="projects-split">
        <div className="manga-page-grid">
          {PROJECTS.map((project, idx) => (
            <article
              className={`manga-panel-card ${project.slot}`}
              key={project.id}
              data-reveal=""
              style={{ '--reveal-delay': `${idx * 80}ms` }}
            >
              <div className="panel-top-bar">
                <span className="panel-number">FILE {project.id}</span>
                <span className="panel-subtitle">{project.subtitle}</span>
              </div>

              <div className="panel-body">
                <h3 className="panel-title">{project.title}</h3>
                <p className="panel-desc">{project.description}</p>

                <ul className="panel-features">
                  {project.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>

                <div className="panel-footer-row">
                  <div className="panel-tech">
                    {project.tech.map((t) => (
                      <span className="tech-chip" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="panel-actions">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="panel-btn"
                    >
                      GITHUB REPO ↗
                    </a>
                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="panel-btn panel-btn-outline"
                      >
                        LIVE DEMO ↗
                      </a>
                    ) : (
                      <span className="panel-demo-note">DEMO: ON REQUEST</span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="projects-visual" aria-label="Lalith ideation and building">
          <figure className="visual-card visual-thinker" data-reveal="">
            <div className="thought-cloud" aria-label="Manga thought dialogue">
              <span className="thought-text">
                <SpokenText
                  sectionId="projects"
                  clipIndex={1}
                  text="“What if I build a system that actually thinks?!”"
                />
              </span>
              <span className="thought-dot thought-dot-1" aria-hidden="true" />
              <span className="thought-dot thought-dot-2" aria-hidden="true" />
            </div>
            <img
              src="/images/projects-thinker.jpg"
              alt="Lalith Srinivas thinking of an idea in manga style"
              className="projects-builder-img"
            />
          </figure>

          <figure className="visual-card visual-builder" data-reveal="" style={{ '--reveal-delay': '120ms' }}>
            <div className="speech-bubble" aria-label="Manga action dialogue">
              <span className="thought-text">
                <SpokenText
                  sectionId="projects"
                  clipIndex={2}
                  text="“Idea locked in. Now we build—line by line!”"
                />
              </span>
              <span className="speech-tail" aria-hidden="true" />
            </div>
            <img
              src="/images/projects-builder.jpg"
              alt="Lalith Srinivas sitting and coding on an HP Victus laptop in manga style"
              className="projects-builder-img"
            />
          </figure>
        </aside>
      </div>
    </section>
  )
}
