import { useEffect, useRef, useState } from 'react'

export default function Reveal({ children, className = '', as: Tag = 'section', ...rest }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true)
            obs.disconnect()
          }
        })
      },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`fade-up ${visible ? 'visible' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
