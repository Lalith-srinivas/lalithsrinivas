import { useMemo } from 'react'
import { useNarration } from '../context/NarrationContext'

function computeWordRanges(words) {
  const weights = words.map((w) => {
    const base = Math.max(2, w.replace(/[^a-zA-Z0-9]/g, '').length)
    const pause = /[.!?—]$/.test(w) ? 4.5 : /[,;:]$/.test(w) ? 2.2 : 0
    return base + pause
  })
  const total = weights.reduce((sum, n) => sum + n, 0) || 1
  let acc = 0
  return weights.map((weight) => {
    const start = acc / total
    acc += weight
    const end = acc / total
    return { start, end }
  })
}

export default function SpokenText({
  sectionId,
  clipIndex = 0,
  text,
  rangeStart = 0,
  rangeEnd = 1,
  timingPower = 1,
}) {
  const { activeSection, activeClip, progress, isPlaying } = useNarration()

  const { words, ranges } = useMemo(() => {
    const split = text.trim().split(/\s+/)
    return { words: split, ranges: computeWordRanges(split) }
  }, [text])

  const isClipActive =
    isPlaying && activeSection === sectionId && activeClip === clipIndex

  const adjustedProgress =
    timingPower === 1 ? progress : Math.pow(Math.max(0, Math.min(1, progress)), timingPower)

  // Map global clip progress [rangeStart, rangeEnd] to local [0, 1]
  const span = Math.max(0.0001, rangeEnd - rangeStart)
  const localProgress = (adjustedProgress - rangeStart) / span
  const isWithinRange = isClipActive && localProgress >= 0 && localProgress < 1

  return (
    <>
      {words.map((word, idx) => {
        const { start, end } = ranges[idx]
        const isCurrent = isWithinRange && localProgress >= start && localProgress < end
        return (
          <span
            key={`${idx}-${word}`}
            className={`spoken-word ${isCurrent ? 'is-spoken-active' : ''}`}
          >
            {word}
            {idx < words.length - 1 ? ' ' : ''}
          </span>
        )
      })}
    </>
  )
}
