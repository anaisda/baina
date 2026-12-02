'use client'
// Pure CSS aurora — avoids @react-three/fiber React 19 peer dep issues
export default function HeroShader({ className = '' }: { className?: string }) {
  return (
    <div className={`hero-aurora ${className}`} aria-hidden="true">
      <div className="hero-aurora__blob hero-aurora__blob--1" />
      <div className="hero-aurora__blob hero-aurora__blob--2" />
      <div className="hero-aurora__blob hero-aurora__blob--3" />
    </div>
  )
}
