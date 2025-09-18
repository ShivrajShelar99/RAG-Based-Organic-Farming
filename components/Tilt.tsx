// components/Tilt.tsx
'use client'
import { useRef } from 'react'

export default function Tilt({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null)

  function onMove(e: React.PointerEvent) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    const rx = (y - 0.5) * 6
    const ry = (x - 0.5) * -10
    el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`
  }
  function onLeave() {
    if (ref.current) ref.current.style.transform = 'rotateX(0deg) rotateY(0deg)'
  }

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} style={{ transformStyle: 'preserve-3d', transition: 'transform .18s ease-out' }}>
      {children}
    </div>
  )
}
