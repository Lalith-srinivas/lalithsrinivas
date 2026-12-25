import SpokenText from './SpokenText'
import './About.css'

const ABOUT_SEGMENTS = [
  'Every protagonist has a beginning. This is mine.',
  "I'm Lalith Srinivas, an aspiring AI Engineer and developer driven by curiosity, creativity, and the desire to build things that matter.",
  'My journey began with a simple curiosity about how technology works. That curiosity gradually turned into a passion for programming, backend development, and artificial intelligence.',
  'From developing backend systems with Python and FastAPI to working with MongoDB, building APIs, and exploring intelligent applications, I believe in learning by building.',
  "I don't just want to write code. I want to understand the systems behind it, solve real-world problems, and turn ambitious ideas into reality.",
  "I'm constantly learning, experimenting, breaking things, and rebuilding them better.",
  'My current mission: Master the art of building intelligent systems and become an AI Engineer who creates technology that makes a difference.',
  'THE JOURNEY IS LONG.',
  'THE SKILLS ARE EVOLVING.',
  'THE STORY IS FAR FROM OVER.',
  'THIS IS ONLY THE BEGINNING.',
]

const SEGMENT_WEIGHTS = ABOUT_SEGMENTS.map((s) => {
  const words = s.trim().split(/\s+/)
  const wordWeight = words.reduce((sum, w) => {
    const base = Math.max(2, w.replace(/[^a-zA-Z0-9]/g, '').length)
    const pause = /[.!?—]$/.test(w) ? 4.5 : /[,;:]$/.test(w) ? 2.2 : 0
    return sum + base + pause
  }, 0)
  return wordWeight + 22
})
const TOTAL_WEIGHT = SEGMENT_WEIGHTS.reduce((a, b) => a + b, 0)
let accWeight = 0
const ABOUT_RANGES = SEGMENT_WEIGHTS.map((w) => {
  const start = accWeight / TOTAL_WEIGHT
  accWeight += w
  const end = accWeight / TOTAL_WEIGHT
  return { start, end }
})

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
              <SpokenText
                sectionId="about"
                text={ABOUT_SEGMENTS[0]}
                rangeStart={ABOUT_RANGES[0].start}
                rangeEnd={ABOUT_RANGES[0].end}
                timingPower={1.08}
              />
            </p>
            <p>
              <SpokenText
                sectionId="about"
                text={ABOUT_SEGMENTS[1]}
                rangeStart={ABOUT_RANGES[1].start}
                rangeEnd={ABOUT_RANGES[1].end}
                timingPower={1.08}
              />
            </p>
            <p>
              <SpokenText
                sectionId="about"
                text={ABOUT_SEGMENTS[2]}
                rangeStart={ABOUT_RANGES[2].start}
                rangeEnd={ABOUT_RANGES[2].end}
                timingPower={1.08}
              />
            </p>
            <p>
              <SpokenText
                sectionId="about"
                text={ABOUT_SEGMENTS[3]}
                rangeStart={ABOUT_RANGES[3].start}
                rangeEnd={ABOUT_RANGES[3].end}
                timingPower={1.08}
              />
            </p>
            <p>
              <SpokenText
                sectionId="about"
                text={ABOUT_SEGMENTS[4]}
                rangeStart={ABOUT_RANGES[4].start}
                rangeEnd={ABOUT_RANGES[4].end}
                timingPower={1.08}
              />
            </p>
            <p>
              <SpokenText
                sectionId="about"
                text={ABOUT_SEGMENTS[5]}
                rangeStart={ABOUT_RANGES[5].start}
                rangeEnd={ABOUT_RANGES[5].end}
                timingPower={1.08}
              />
            </p>
            <p className="about-mission">
              <strong>
                <SpokenText
                  sectionId="about"
                  text="My current mission:"
                  rangeStart={ABOUT_RANGES[6].start}
                  rangeEnd={
                    ABOUT_RANGES[6].start +
                    (ABOUT_RANGES[6].end - ABOUT_RANGES[6].start) * 0.16
                  }
                  timingPower={1.08}
                />
              </strong>{' '}
              <SpokenText
                sectionId="about"
                text="Master the art of building intelligent systems and become an AI Engineer who creates technology that makes a difference."
                rangeStart={
                  ABOUT_RANGES[6].start +
                  (ABOUT_RANGES[6].end - ABOUT_RANGES[6].start) * 0.16
                }
                rangeEnd={ABOUT_RANGES[6].end}
                timingPower={1.08}
              />
            </p>
          </div>

          <footer className="about-finale" data-reveal="" style={{ '--reveal-delay': '160ms' }}>
            <p className="about-finale-lines">
              <SpokenText
                sectionId="about"
                text={ABOUT_SEGMENTS[7]}
                rangeStart={ABOUT_RANGES[7].start}
                rangeEnd={ABOUT_RANGES[7].end}
                timingPower={1.08}
              />
              <br />
              <SpokenText
                sectionId="about"
                text={ABOUT_SEGMENTS[8]}
                rangeStart={ABOUT_RANGES[8].start}
                rangeEnd={ABOUT_RANGES[8].end}
                timingPower={1.08}
              />
              <br />
              <SpokenText
                sectionId="about"
                text={ABOUT_SEGMENTS[9]}
                rangeStart={ABOUT_RANGES[9].start}
                rangeEnd={ABOUT_RANGES[9].end}
                timingPower={1.08}
              />
            </p>
            <p className="about-finale-bold">
              <SpokenText
                sectionId="about"
                text={ABOUT_SEGMENTS[10]}
                rangeStart={ABOUT_RANGES[10].start}
                rangeEnd={ABOUT_RANGES[10].end}
                timingPower={1.08}
              />
            </p>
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
