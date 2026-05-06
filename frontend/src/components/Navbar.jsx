import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import './Navbar.css'

export default function Navbar() {
  const navRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.5 }
    )
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav ref={navRef} className="navbar">
      <div className="navbar__logo">
        <span className="navbar__logo-text">INSTAPRESS</span>
        <span className="navbar__logo-sub">Impresión Offset · Medellín</span>
      </div>
      <ul className="navbar__links">
        <li><button onClick={() => scrollTo('servicios')}>Servicios</button></li>
        <li><button onClick={() => scrollTo('galeria')}>Galería</button></li>
        <li><button onClick={() => scrollTo('contacto')}>Contacto</button></li>
      </ul>
    </nav>
  )
}
