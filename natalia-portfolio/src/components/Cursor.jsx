import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)
  const rafRef = useRef(null)
  const targetRef = useRef({ x: -100, y: -100 })
  const currentRef = useRef({ x: -100, y: -100 })

  useEffect(() => {
    const onMove = (e) => {
      targetRef.current = { x: e.clientX, y: e.clientY }
    }

    const lerp = (a, b, t) => a + (b - a) * t

    const animate = () => {
      currentRef.current.x = lerp(currentRef.current.x, targetRef.current.x, 0.15)
      currentRef.current.y = lerp(currentRef.current.y, targetRef.current.y, 0.15)
      setPos({ x: currentRef.current.x, y: currentRef.current.y })
      rafRef.current = requestAnimationFrame(animate)
    }

    const onEnter = (e) => {
      if (e.target.closest('a, button, [data-cursor="hover"]')) {
        setHovered(true)
      }
    }

    const onLeave = (e) => {
      if (e.target.closest('a, button, [data-cursor="hover"]')) {
        setHovered(false)
      }
    }

    const onDown = () => setClicked(true)
    const onUp = () => setClicked(false)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onEnter)
    window.addEventListener('mouseout', onLeave)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onEnter)
      window.removeEventListener('mouseout', onLeave)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      {/* Dot */}
      <div
        className="fixed top-0 left-0 z-[99999] pointer-events-none mix-blend-difference"
        style={{
          transform: `translate(${targetRef.current.x - 4}px, ${targetRef.current.y - 4}px)`,
          width: 8,
          height: 8,
          borderRadius: '50%',
          backgroundColor: '#F5F4F0',
          transition: 'transform 0.05s linear',
        }}
      />
      {/* Ring */}
      <div
        className="fixed top-0 left-0 z-[99998] pointer-events-none mix-blend-difference"
        style={{
          transform: `translate(${pos.x - (hovered ? 24 : 16)}px, ${pos.y - (hovered ? 24 : 16)}px)`,
          width: hovered ? 48 : 32,
          height: hovered ? 48 : 32,
          borderRadius: '50%',
          border: '1px solid #F5F4F0',
          transition: 'width 0.3s ease, height 0.3s ease, transform 0.05s linear',
          opacity: clicked ? 0.5 : 1,
        }}
      />
    </>
  )
}
