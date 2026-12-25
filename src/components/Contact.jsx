import SpokenText from './SpokenText'
import './Contact.css'

const CONTACT_LINKS = [
  {
    name: 'GitHub',
    handle: '@Lalith-srinivas',
    href: 'https://github.com/Lalith-srinivas',
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    handle: 'in/lalith-pattem',
    href: 'https://linkedin.com/in/lalith-pattem',
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    handle: '@lalith_1267_',
    href: 'https://www.instagram.com/lalith_1267_/',
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'Email',
    handle: 'lalithsrinivaspattem@gmail.com',
    href: 'mailto:lalithsrinivaspattem@gmail.com',
    external: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </svg>
    ),
  },
]

export default function Contact() {
  return (
    <section className="contact-section" id="contact" aria-label="Next Chapter Contact">
      <div className="contact-grain" aria-hidden="true" />

      <header className="contact-header" data-reveal="">
        <h2 className="contact-title">NEXT CHAPTER</h2>
        <blockquote className="contact-quote">
          <SpokenText
            sectionId="contact"
            text="“Every great story begins with a connection.”"
          />
        </blockquote>
        <div className="contact-divider" aria-hidden="true">
          <span />
          <svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor">
            <path d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4L12 1Z" />
          </svg>
          <span />
        </div>
      </header>

      <div className="contact-split">
        {/* Left Side: Direct Manga Link Cards */}
        <nav className="contact-links" aria-label="Social and contact links">
          {CONTACT_LINKS.map((item, idx) => (
            <a
              key={item.name}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              className="contact-card"
              data-reveal=""
              style={{ '--reveal-delay': `${idx * 75}ms` }}
            >
              <span className="contact-icon" aria-hidden="true">
                {item.icon}
              </span>
              <span className="contact-meta">
                <span className="contact-name">{item.name}</span>
                <span className="contact-handle">{item.handle}</span>
              </span>
              <span className="contact-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </nav>

        {/* Right Side: Manga Alliance Handshake Illustration */}
        <div className="contact-visual" data-reveal="" style={{ '--reveal-delay': '140ms' }}>
          <img
            src="/images/contact-handshake.jpg"
            alt="Manga illustration of Lalith clasping forearms with a collaborator"
            className="contact-handshake-img"
          />
        </div>
      </div>
    </section>
  )
}
