import { useEffect, useState } from 'react'

export default function TypedText({ words, className = '' }) {
  const [text, setText] = useState('')

  useEffect(() => {
    let wi = 0
    let ci = 0
    let deleting = false
    let timeout

    const tick = () => {
      const w = words[wi]
      if (!deleting) {
        ci++
        setText(w.slice(0, ci))
        if (ci === w.length) {
          deleting = true
          timeout = setTimeout(tick, 2200)
          return
        }
      } else {
        ci--
        setText(w.slice(0, ci))
        if (ci === 0) {
          deleting = false
          wi = (wi + 1) % words.length
        }
      }
      timeout = setTimeout(tick, deleting ? 38 : 58)
    }

    timeout = setTimeout(tick, 800)
    return () => clearTimeout(timeout)
  }, [words])

  return <span className={className}>{text}</span>
}
