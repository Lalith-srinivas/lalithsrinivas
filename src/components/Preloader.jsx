import { useEffect, useState } from 'react'
import './Preloader.css'

const FLIP_FRAMES = [
  { src: '/images/portrait-scarf.jpg', label: 'ORIGIN // 01' },
  { src: '/images/about-panel-eyes.png', label: 'FOCUS // 02' },
  { src: '/images/projects-thinker.jpg', label: 'IDEATION // 03' },
  { src: '/images/projects-builder.jpg', label: 'EXECUTION // 04' },
  { src: '/images/contact-handshake.jpg', label: 'ALLIANCE // 05' },
  { src: '/images/portrait-main.jpg', label: 'AWAKENING // 06' },
]

export default function Preloader({ onFinish, onUserClick }) {
  const [frameIdx, setFrameIdx] = useState(0)
  const [phase, setPhase] = useState('flip') // 'flip' | 'title' | 'exit'
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Preload flip images
    FLIP_FRAMES.forEach((f) => {
      const img = new Image()
      img.src = f.src
    })

    // Rapid page-flip cycle (Marvel comic intro feel)
    const flipTimer = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % FLIP_FRAMES.length)
    }, 210)

    const progTimer = window.setInterval(() => {
      setProgress((prev) => Math.min(100, prev + 6))
    }, 95)

    const titleTimer = window.setTimeout(() => {
      window.clearInterval(flipTimer)
      setProgress(100)
      setPhase('title')
    }, 1650)

    const exitTimer = window.setTimeout(() => {
      setPhase('exit')
    }, 2850)

    const doneTimer = window.setTimeout(() => {
      onFinish?.(false)
    }, 3450)

    return () => {
      window.clearInterval(flipTimer)
      window.clearInterval(progTimer)
      window.clearTimeout(titleTimer)
      window.clearTimeout(exitTimer)
      window.clearTimeout(doneTimer)
    }
  }, [onFinish])

  const handleEnterNow = () => {
    if (phase === 'exit') return
    onUserClick?.()
    setPhase('exit')
    window.setTimeout(() => {
      onFinish?.(true)
    }, 580)
  }

  const current = FLIP_FRAMES[frameIdx]

  return (
    <div
      className={`preloader-overlay phase-${phase}`}
      role="dialog"
      aria-label="Portfolio intro loading"
      onClick={handleEnterNow}
    >
      <div className="preloader-speedlines" aria-hidden="true" />
      <div className="preloader-grain" aria-hidden="true" />

      {/* Top & Bottom Manga Shutters for Split Exit */}
      <div className="preloader-shutter shutter-top" aria-hidden="true" />
      <div className="preloader-shutter shutter-bottom" aria-hidden="true" />

      <div className="preloader-stage">
        {phase === 'flip' && (
          <div className="flip-stage">
            <div className="flip-meta-top">
              <span>VOL. 01</span>
              <span>{current.label}</span>
            </div>

            <div className="flip-card" key={frameIdx}>
              <img src={current.src} alt="" />
              <div className="flip-halftone" aria-hidden="true" />
            </div>

            <div className="flip-progress-wrap">
              <div className="flip-progress-bar">
                <span style={{ width: `${progress}%` }} />
              </div>
              <span className="flip-progress-pct">{progress}%</span>
            </div>
          </div>
        )}

        {(phase === 'title' || phase === 'exit') && (
          <div className="slam-title-card">
            <span className="slam-kicker">ISSUE #01 // PROTAGONIST</span>
            <h2 className="slam-name">LALITH SRINIVAS</h2>
            <p className="slam-role">AI ENGINEER • FOUNDER OF WEBRYZA</p>
          </div>
        )}

        <button
          type="button"
          className="preloader-skip"
          onClick={(e) => {
            e.stopPropagation()
            handleEnterNow()
          }}
        >
          ENTER STORY →
        </button>
      </div>
    </div>
  )
}
