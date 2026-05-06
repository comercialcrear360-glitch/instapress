import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Gallery.css'

gsap.registerPlugin(ScrollTrigger)

const ITEMS = [
  { id: 1, label: 'Libros académicos', category: 'Libros', color: '#ff8c00' },
  { id: 2, label: 'Agendas empresariales', category: 'Agendas', color: '#ff4500' },
  { id: 3, label: 'Libros de poesía', category: 'Libros', color: '#ff8c00' },
  { id: 4, label: 'Libretas artesanales', category: 'Libretas', color: '#ffa500' },
  { id: 5, label: 'Revistas corporativas', category: 'Revistas', color: '#ff6000' },
  { id: 6, label: 'Catálogos offset', category: 'Catálogos', color: '#ff8c00' },
]

export default function Gallery() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const itemsRef = useRef([])

  useEffect(() => {
    gsap.fromTo(titleRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: titleRef.current, start: 'top 80%' }
      }
    )

    // Efecto "telón" en cada item: cortina naranja que revela
    itemsRef.current.forEach((item, i) => {
      if (!item) return
      const cover = item.querySelector('.gallery-item__cover')
      const tl = gsap.timeline({
        scrollTrigger: { trigger: item, start: 'top 85%' }
      })
      tl.fromTo(cover,
        { scaleX: 1, transformOrigin: 'left center' },
        { scaleX: 0, duration: 0.6, ease: 'power3.inOut', delay: i * 0.08 }
      )
      tl.fromTo(item.querySelector('.gallery-item__content'),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
        '-=0.2'
      )
    })
  }, [])

  return (
    <section ref={sectionRef} id="galeria" className="gallery">
      <div ref={titleRef} className="gallery__header">
        <span className="gallery__label">Trabajos</span>
        <h2 className="gallery__title">Tipos de <span>Producción</span></h2>
      </div>

      <div className="gallery__grid">
        {ITEMS.map((item, i) => (
          <div
            key={item.id}
            ref={el => itemsRef.current[i] = el}
            className="gallery-item"
          >
            {/* Placeholder visual con gradiente */}
            <div className="gallery-item__bg" style={{ '--accent': item.color }}>
              <div className="gallery-item__pattern" />
              <div className="gallery-item__icon">📖</div>
            </div>
            {/* Cortina reveladora */}
            <div className="gallery-item__cover" />
            {/* Info */}
            <div className="gallery-item__content">
              <span className="gallery-item__category">{item.category}</span>
              <h3 className="gallery-item__title">{item.label}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
