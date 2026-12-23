import './About.css'

export default function About() {
  return (
    <section className="about-poster" id="about" aria-label="About Me">
      {/* Left Black Vertical Manga Sidebar */}
      <aside className="about-sidebar" aria-label="Character dossier sidebar">
        <div className="about-kanji" aria-hidden="true">
          ラリス・スリニバス
        </div>

        <div className="about-panels">
          <div className="about-panel-card">
            <img
              src="/images/about-panel-eyes.png"
              alt="Lalith Srinivas focused eyes manga panel"
            />
          </div>
          <div className="about-panel-card">
            <img
              src="/images/portrait-main.jpg"
              alt="Lalith Srinivas portrait manga panel"
            />
          </div>
        </div>
      </aside>

      {/* Main Poster Canvas */}
      <div className="about-canvas">
        <div className="about-grain" aria-hidden="true" />

        <div className="about-content">
          <header className="about-title-block" data-reveal="">
            <h2 className="about-title-main">LALITH</h2>
            <p className="about-title-sub">SRINIVAS</p>
          </header>

          <div className="about-story" data-reveal="" style={{ '--reveal-delay': '100ms' }}>
            <p className="about-lead">
              Every protagonist has a beginning. This is mine.
            </p>
            <p>
              I&apos;m Lalith Srinivas, an aspiring AI Engineer and developer driven
              by curiosity, creativity, and the desire to build things that matter.
            </p>
            <p>
              My journey began with a simple curiosity about how technology works.
              That curiosity gradually turned into a passion for programming,
              backend development, and artificial intelligence.
            </p>
            <p>
              From developing backend systems with Python and FastAPI to working
              with MongoDB, building APIs, and exploring intelligent applications, I
              believe in learning by building.
            </p>
            <p>
              I don&apos;t just want to write code. I want to understand the systems
              behind it, solve real-world problems, and turn ambitious ideas into
              reality.
            </p>
            <p>
              I&apos;m constantly learning, experimenting, breaking things, and
              rebuilding them better.
            </p>
            <p className="about-mission">
              <strong>My current mission:</strong> Master the art of building
              intelligent systems and become an AI Engineer who creates technology
              that makes a difference.
            </p>
          </div>

          <footer className="about-finale" data-reveal="" style={{ '--reveal-delay': '160ms' }}>
            <p className="about-finale-lines">
              THE JOURNEY IS LONG.
              <br />
              THE SKILLS ARE EVOLVING.
              <br />
              THE STORY IS FAR FROM OVER.
            </p>
            <p className="about-finale-bold">THIS IS ONLY THE BEGINNING.</p>
          </footer>
        </div>

        {/* Right Foreground Manga Character */}
        <div className="about-character-wrap" data-reveal="" style={{ '--reveal-delay': '120ms' }}>
          <img
            src="/images/portrait-scarf-cutout.png"
            alt="Lalith Srinivas in manga scarf"
            className="about-character"
          />
        </div>
      </div>
    </section>
  )
}
