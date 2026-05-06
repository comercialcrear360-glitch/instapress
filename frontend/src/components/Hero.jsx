import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import InkParticles from './InkParticles'
import PrintingMachine from './PrintingMachine'
import './Hero.css'

function HeroContent() {
  const textRef = useRef(null)
  const subtitleRef = useRef(null)
  const ctaRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 1.2 })
    tl.fromTo(textRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1, ease: 'power4.out' }
    )
    .fromTo(subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo(ctaRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' },
      '-=0.3'
    )
  }, [])

  return (
    <div className="hero__overlay">
      <div ref={textRef} className="hero__title">
        <span className="hero__title-line">IMPRESIÓN</span>
        <span className="hero__title-line hero__title-line--accent">OFFSET</span>
        <span className="hero__title-line">DE PRECISIÓN</span>
      </div>
      <p ref={subtitleRef} className="hero__subtitle">
        Libros · Agendas · Libretas · Publicaciones<br />
        <span>Medellín · Cobertura nacional</span>
      </p>
      <div ref={ctaRef} className="hero__cta-group">
        <button
          className="hero__btn hero__btn--primary"
          onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Solicitar cotización
        </button>
        <button
          className="hero__btn hero__btn--secondary"
          onClick={() => document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Ver servicios
        </button>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="hero">
      {/* Ilustración SVG de la prensa offset */}
      <PrintingMachine />

      {/* Partículas de tinta */}
      <InkParticles />

      {/* Contenido HTML sobre el canvas */}
      <HeroContent />

      {/* Indicador de scroll */}
      <div className="hero__scroll-hint">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  )
}
