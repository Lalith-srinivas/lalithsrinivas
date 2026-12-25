import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

const SECTION_ORDER = ['hero', 'about', 'skills', 'projects', 'contact', 'footer']

const SECTION_AUDIO = {
  hero: ['/audio/hero.mp3'],
  about: ['/audio/about_voice.mp3'],
  skills: ['/audio/skills.mp3'],
  projects: ['/audio/projects-1.mp3', '/audio/project-2.mp3', '/audio/project-3.mp3'],
  contact: ['/audio/contact.mp3'],
  footer: ['/audio/footer.mp3'],
}

const NarrationContext = createContext({
  activeSection: 'hero',
  activeClip: 0,
  progress: 0,
  isPlaying: false,
  voiceEnabled: true,
  needsUnlock: false,
  setActiveSection: () => {},
  toggleVoice: () => {},
  startAfterPreloader: () => {},
})

export function NarrationProvider({ children, ready = true }) {
  const [activeSection, setActiveSectionState] = useState('hero')
  const [activeClip, setActiveClip] = useState(0)
  const [progress, setProgress] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [needsUnlock, setNeedsUnlock] = useState(false)

  const audioRef = useRef(null)
  const rafRef = useRef(0)
  const sectionRef = useRef('hero')
  const clipRef = useRef(0)
  const enabledRef = useRef(true)
  const directionRef = useRef('down')
  const unlockedRef = useRef(false)

  const stopAudio = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    const audio = audioRef.current
    if (audio) {
      audio.pause()
      audio.currentTime = 0
    }
    setIsPlaying(false)
    setProgress(0)
  }, [])

  const startLoop = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    const tick = () => {
      const audio = audioRef.current
      if (audio && !audio.paused && audio.duration > 0) {
        const leadIn = Math.min(0.28, audio.duration * 0.04)
        const effective = Math.max(0, audio.currentTime - leadIn)
        const usable = Math.max(0.1, audio.duration - leadIn)
        setProgress(Math.min(1, effective / usable))
        rafRef.current = requestAnimationFrame(tick)
      }
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [])

  const playClip = useCallback(
    (section, clipIdx) => {
      const list = SECTION_AUDIO[section]
      if (!list || clipIdx >= list.length || !enabledRef.current) {
        stopAudio()
        return
      }

      if (!audioRef.current) {
        audioRef.current = new Audio()
        audioRef.current.preload = 'auto'
      }
      const audio = audioRef.current
      const src = list[clipIdx]

      sectionRef.current = section
      clipRef.current = clipIdx
      setActiveClip(clipIdx)
      setProgress(0)

      audio.src = src
      audio.currentTime = 0

      audio.onended = () => {
        cancelAnimationFrame(rafRef.current)
        setProgress(1)
        const nextClip = clipIdx + 1
        if (nextClip < list.length && sectionRef.current === section && enabledRef.current) {
          playClip(section, nextClip)
        } else {
          setIsPlaying(false)
        }
      }

      audio
        .play()
        .then(() => {
          unlockedRef.current = true
          setNeedsUnlock(false)
          setIsPlaying(true)
          startLoop()
        })
        .catch(() => {
          // Browser blocked autoplay before first user gesture
          setNeedsUnlock(true)
          setIsPlaying(false)
        })
    },
    [startLoop, stopAudio]
  )

  const setActiveSection = useCallback(
    (nextSection) => {
      if (!nextSection || nextSection === sectionRef.current) return

      const prevIdx = SECTION_ORDER.indexOf(sectionRef.current)
      const nextIdx = SECTION_ORDER.indexOf(nextSection)
      const movingDown = nextIdx > prevIdx

      directionRef.current = movingDown ? 'down' : 'up'
      sectionRef.current = nextSection
      setActiveSectionState(nextSection)
      setActiveClip(0)
      setProgress(0)

      if (movingDown && enabledRef.current) {
        playClip(nextSection, 0)
      } else {
        stopAudio()
      }
    },
    [playClip, stopAudio]
  )

  const toggleVoice = useCallback(() => {
    setVoiceEnabled((prev) => {
      const next = !prev
      enabledRef.current = next
      if (next) {
        setNeedsUnlock(false)
        playClip(sectionRef.current, 0)
      } else {
        stopAudio()
      }
      return next
    })
  }, [playClip, stopAudio])

  // Initial play attempt when ready + one-time unlock on first user interaction if blocked
  useEffect(() => {
    if (!ready) return undefined
    playClip(sectionRef.current, 0)

    const events = ['scroll', 'wheel', 'pointerdown', 'touchstart', 'touchend', 'click', 'keydown']
    const cleanupListeners = () => {
      events.forEach((evt) => window.removeEventListener(evt, unlock, { capture: true }))
    }

    const unlock = () => {
      if (unlockedRef.current) {
        cleanupListeners()
        return
      }
      if (!enabledRef.current || directionRef.current === 'up') return
      playClip(sectionRef.current, clipRef.current)
    }

    events.forEach((evt) => window.addEventListener(evt, unlock, { passive: true, capture: true }))
    return () => {
      cleanupListeners()
      cancelAnimationFrame(rafRef.current)
      audioRef.current?.pause()
    }
  }, [playClip, ready])

  const startAfterPreloader = useCallback(() => {
    if (enabledRef.current) {
      playClip(sectionRef.current, 0)
    }
  }, [playClip])

  return (
    <NarrationContext.Provider
      value={{
        activeSection,
        activeClip,
        progress,
        isPlaying,
        voiceEnabled,
        needsUnlock,
        setActiveSection,
        toggleVoice,
        startAfterPreloader,
      }}
    >
      {children}

      {/* Floating Manga Voice Control Pill */}
      <button
        type="button"
        className={`voice-toggle ${isPlaying ? 'is-speaking' : ''} ${
          needsUnlock && voiceEnabled ? 'needs-unlock' : ''
        }`}
        onClick={toggleVoice}
        aria-label={voiceEnabled ? 'Mute voice narration' : 'Enable voice narration'}
      >
        <span className="voice-dot" aria-hidden="true" />
        <span>
          {!voiceEnabled
            ? 'VOICE: OFF'
            : needsUnlock
              ? 'TAP FOR VOICE'
              : isPlaying
                ? 'SPEAKING'
                : 'VOICE: ON'}
        </span>
      </button>
    </NarrationContext.Provider>
  )
}

export const useNarration = () => useContext(NarrationContext)
