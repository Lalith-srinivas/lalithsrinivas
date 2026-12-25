import SpokenText from './SpokenText'
import './Skills.css'

const SKILLS = [
  {
    name: 'Python',
    tag: '(core)',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 10c-9 0-12 4-12 9v5h13v3H16c-5 0-8 4-8 10s3 10 8 10h5v-6c0-5 4-8 9-8h12c4 0 7-3 7-7V19c0-5-4-9-17-9Z" />
        <path d="M32 54c9 0 12-4 12-9v-5H31v-3h17c5 0 8-4 8-10s-3-10-8-10h-5v6c0 5-4 8-9 8H22c-4 0-7 3-7 7v7c0 5 4 9 17 9Z" />
        <circle cx="25" cy="17" r="1.8" fill="currentColor" stroke="none" />
        <circle cx="39" cy="47" r="1.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'FastAPI',
    tag: '(backend)',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="32" cy="32" r="22" />
        <circle cx="32" cy="32" r="17" strokeDasharray="3 3" strokeWidth="1.3" />
        <path d="M35 15L22 34h10l-3 15 13-19H32l3-15Z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'MongoDB',
    tag: '(database)',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 9c8 9 13 18 13 27 0 9-6 15-13 18-7-3-13-9-13-18 0-9 5-18 13-27Z" />
        <path d="M32 14v43" />
        <path d="M32 28l6-5M32 36l-6-5" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    name: 'SQL',
    tag: '(database)',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="32" cy="17" rx="18" ry="6.5" />
        <path d="M14 17v10c0 3.6 8 6.5 18 6.5s18-2.9 18-6.5V17" />
        <path d="M14 27v10c0 3.6 8 6.5 18 6.5s18-2.9 18-6.5V27" />
        <path d="M14 37v10c0 3.6 8 6.5 18 6.5s18-2.9 18-6.5V37" />
      </svg>
    ),
  },
  {
    name: 'AI & LLMs',
    tag: '(intelligence)',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="32" cy="32" r="9" />
        <circle cx="32" cy="32" r="3.2" fill="currentColor" stroke="none" />
        <path d="M32 10v13M32 41v13M10 32h13M41 32h13" />
        <path d="M16.5 16.5l9 9M38.5 38.5l9 9M47.5 16.5l-9 9M25.5 38.5l-9 9" />
        <circle cx="32" cy="10" r="2.2" fill="currentColor" stroke="none" />
        <circle cx="32" cy="54" r="2.2" fill="currentColor" stroke="none" />
        <circle cx="10" cy="32" r="2.2" fill="currentColor" stroke="none" />
        <circle cx="54" cy="32" r="2.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'REST APIs',
    tag: '(systems)',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="17" cy="32" r="7" />
        <circle cx="47" cy="32" r="7" />
        <path d="M24 29h16M40 35H24" />
        <path d="M36 25l4 4-4 4M28 31l-4 4 4 4" />
        <path d="M32 13v7M32 44v7" strokeDasharray="2 3" />
      </svg>
    ),
  },
  {
    name: 'NumPy',
    tag: '(compute)',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="32,10 51,21 51,43 32,54 13,43 13,21" />
        <path d="M32 10v22l19 11M32 32L13 43M13 21l19 11 19-11" />
      </svg>
    ),
  },
  {
    name: 'Pandas',
    tag: '(data)',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="19" cy="18" r="5" fill="currentColor" stroke="none" />
        <circle cx="45" cy="18" r="5" fill="currentColor" stroke="none" />
        <circle cx="32" cy="34" r="18" fill="#f2f0ea" />
        <ellipse cx="25" cy="32" rx="4.5" ry="5.5" transform="rotate(-15 25 32)" fill="currentColor" stroke="none" />
        <ellipse cx="39" cy="32" rx="4.5" ry="5.5" transform="rotate(15 39 32)" fill="currentColor" stroke="none" />
        <circle cx="25.5" cy="31.5" r="1.3" fill="#f2f0ea" stroke="none" />
        <circle cx="38.5" cy="31.5" r="1.3" fill="#f2f0ea" stroke="none" />
        <path d="M29 40h6l-3 3-3-3Z" fill="currentColor" stroke="none" />
        <path d="M27 45c2 2 8 2 10 0" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    name: 'Matplotlib',
    tag: '(visuals)',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 50h40" />
        <path d="M12 14v36" />
        <rect x="18" y="34" width="6" height="16" fill="currentColor" stroke="none" />
        <rect x="29" y="26" width="6" height="24" fill="currentColor" stroke="none" />
        <rect x="40" y="18" width="6" height="32" fill="currentColor" stroke="none" />
        <path d="M17 29l11-9 11-5 9-3" strokeWidth="1.8" strokeDasharray="3 2" />
      </svg>
    ),
  },
  {
    name: 'React',
    tag: '(frontend)',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="32" cy="32" r="3.5" fill="currentColor" stroke="none" />
        <ellipse cx="32" cy="32" rx="22" ry="8.5" />
        <ellipse cx="32" cy="32" rx="22" ry="8.5" transform="rotate(60 32 32)" />
        <ellipse cx="32" cy="32" rx="22" ry="8.5" transform="rotate(120 32 32)" />
      </svg>
    ),
  },
  {
    name: 'Git',
    tag: '(workflow)',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="20" cy="16" r="4.5" />
        <circle cx="20" cy="48" r="4.5" />
        <circle cx="44" cy="26" r="4.5" />
        <path d="M20 20.5v23" />
        <path d="M20 38c0-9 24-3 24-7.5" />
      </svg>
    ),
  },
  {
    name: 'Excel',
    tag: '(analytics)',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <rect x="13" y="13" width="38" height="38" rx="3" />
        <path d="M13 25h38M13 38h38M26 13v38M39 13v38" strokeWidth="1.5" />
        <path d="M18 18l5 5M23 18l-5 5" strokeWidth="2.2" />
      </svg>
    ),
  },
]

function SparkleStar() {
  return (
    <svg className="skill-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4L12 1Z" />
    </svg>
  )
}

export default function Skills() {
  return (
    <section className="skills-sheet" id="skills" aria-label="Character Abilities">
      <div className="skills-grain" aria-hidden="true" />

      <header className="skills-header" data-reveal="">
        <h2 className="skills-title">CHARACTER ABILITIES</h2>
        <p className="skills-subtitle">
          <span>•</span>
          <span>code.</span>
          <span>systems.</span>
          <span>intelligence.</span>
          <span>•</span>
        </p>

        <blockquote className="skills-quote">
          <SpokenText
            sectionId="skills"
            text="“Every skill is a weapon. Every project is a battlefield.”"
          />
        </blockquote>

        <div className="skills-divider-top" aria-hidden="true">
          <span className="skills-line" />
          <SparkleStar />
          <span className="skills-line" />
        </div>
      </header>

      <div className="skills-grid">
        {SKILLS.map((skill, idx) => (
          <article
            className="skill-item"
            key={skill.name}
            data-reveal=""
            style={{ '--reveal-delay': `${(idx % 4) * 70}ms` }}
          >
            <div className="skill-emblem" aria-hidden="true">
              {skill.icon}
            </div>

            <div className="skill-item-rule" aria-hidden="true">
              <span />
              <SparkleStar />
              <span />
            </div>

            <h3 className="skill-name">{skill.name}</h3>
            <span className="skill-tag">{skill.tag}</span>
          </article>
        ))}
      </div>

      <footer className="skills-footer" data-reveal="">
        <span className="skills-line" aria-hidden="true" />
        <SparkleStar />
        <p className="skills-footer-text">
          ONE CRAFT. &nbsp; ONE PATH. &nbsp; CONTINUOUS EVOLUTION.
        </p>
        <SparkleStar />
        <span className="skills-line" aria-hidden="true" />
      </footer>
    </section>
  )
}
