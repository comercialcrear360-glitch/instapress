import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Services.css'

gsap.registerPlugin(ScrollTrigger)

const SERVICES_DEFAULT = [
  {
    id: 1,
    icon: '⬛',
    title: 'Impresión Offset BN',
    desc: 'Alta velocidad y precisión para interiores en blanco y negro. Ideal para libros, manuales y publicaciones de alto tiraje.',
    detail: 'Hasta 10,000 ejemplares por tiraje'
  },
  {
    id: 2,
    icon: '🎨',
    title: 'Impresión Offset Color',
    desc: 'Reproducción fiel de color CMYK para portadas, insertos y publicaciones a color con acabado profesional.',
    detail: 'Registro perfecto 4 tintas'
  },
  {
    id: 3,
    icon: '📗',
    title: 'Fabricación de Libros',
    desc: 'Proceso completo: impresión, doblado, alzado, cosido al hilo y encuadernación en pasta blanda o dura.',
    detail: 'Pasta blanda y pasta dura'
  },
  {
    id: 4,
    icon: '📓',
    title: 'Agendas y Libretas',
    desc: 'Diseño y fabricación de agendas personalizadas, libretas, cuadernos con argollado o encuadernación especial.',
    detail: 'Formatos personalizados'
  },
  {
    id: 5,
    icon: '✂️',
    title: 'Acabados Especiales',
    desc: 'Laminado mate/brillante, reserva UV, troquelado, grafado, plastificado y demás acabados para un producto premium.',
    detail: 'UV · Laminado · Troquel'
  },
  {
    id: 6,
    icon: '🚚',
    title: 'Cobertura Nacional',
    desc: 'Desde Medellín enviamos a todo Colombia. Manejo logístico, empaque y entrega con tracking de tu pedido.',
    detail: 'Envíos a todo Colombia'
  },
]

export default function Services() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const cardsRef = useRef([])
  const [services, setServices] = useState(SERVICES_DEFAULT)

  useEffect(() => {
    // Cargar servicios desde Flask si está disponible
    fetch('http://localhost:5001/api/content')
      .then(r => r.json())
      .then(data => { if (data.services) setServices(data.services) })
      .catch(() => {}) // silencioso — usa defaults

    // Animación título con ScrollTrigger
    gsap.fromTo(titleRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: titleRef.current, start: 'top 80%' }
      }
    )

    // Animación cards en cascada
    cardsRef.current.forEach((card, i) => {
      if (!card) return
      gsap.fromTo(card,
        { opacity: 0, y: 80, rotateX: 15 },
        {
          opacity: 1, y: 0, rotateX: 0,
          duration: 0.7, ease: 'power3.out',
          delay: i * 0.1,
          scrollTrigger: { trigger: card, start: 'top 85%' }
        }
      )
    })
  }, [])

  return (
    <section ref={sectionRef} id="servicios" className="services">
      <div className="services__bg-text">OFFSET</div>

      <div ref={titleRef} className="services__header">
        <span className="services__label">Lo que hacemos</span>
        <h2 className="services__title">Servicios de <span>Impresión</span></h2>
        <p className="services__subtitle">
          Tecnología offset de alta precisión para cada tipo de publicación
        </p>
      </div>

      <div className="services__grid">
        {services.map((s, i) => (
          <div
            key={s.id}
            ref={el => cardsRef.current[i] = el}
            className="service-card"
          >
            <div className="service-card__icon">{s.icon}</div>
            <h3 className="service-card__title">{s.title}</h3>
            <p className="service-card__desc">{s.desc}</p>
            <div className="service-card__detail">{s.detail}</div>
            <div className="service-card__line" />
          </div>
        ))}
      </div>
    </section>
  )
}
