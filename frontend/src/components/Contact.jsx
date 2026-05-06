import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect } from 'react'
import './Contact.css'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const sectionRef = useRef(null)
  const formRef = useRef(null)
  const infoRef = useRef(null)
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', mensaje: '' })
  const [status, setStatus] = useState(null) // null | 'sending' | 'ok' | 'error'

  useEffect(() => {
    gsap.fromTo(infoRef.current,
      { opacity: 0, x: -60 },
      {
        opacity: 1, x: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }
      }
    )
    gsap.fromTo(formRef.current,
      { opacity: 0, x: 60 },
      {
        opacity: 1, x: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }
      }
    )
  }, [])

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('http://localhost:5001/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (res.ok) {
        setStatus('ok')
        setForm({ nombre: '', email: '', telefono: '', mensaje: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section ref={sectionRef} id="contacto" className="contact">
      <div ref={infoRef} className="contact__info">
        <span className="contact__label">Contáctanos</span>
        <h2 className="contact__title">Solicita tu <span>cotización</span></h2>
        <p className="contact__desc">
          Cuéntanos tu proyecto y te daremos una propuesta personalizada.
          Respondemos en menos de 24 horas.
        </p>

        <div className="contact__data">
          <div className="contact__data-item">
            <span className="contact__data-icon">📍</span>
            <div>
              <strong>Ubicación</strong>
              <p>Medellín, Antioquia, Colombia</p>
            </div>
          </div>
          <div className="contact__data-item">
            <span className="contact__data-icon">📞</span>
            <div>
              <strong>Teléfono</strong>
              <p>+57 (4) 000 0000</p>
            </div>
          </div>
          <div className="contact__data-item">
            <span className="contact__data-icon">✉️</span>
            <div>
              <strong>Email</strong>
              <p>contacto@instapress.com.co</p>
            </div>
          </div>
          <div className="contact__data-item">
            <span className="contact__data-icon">🕐</span>
            <div>
              <strong>Atención</strong>
              <p>Lun–Vie 8am–6pm · Sáb 8am–1pm</p>
            </div>
          </div>
        </div>
      </div>

      <form ref={formRef} className="contact__form" onSubmit={handleSubmit}>
        <div className="contact__field">
          <label>Nombre completo</label>
          <input
            type="text" name="nombre" value={form.nombre}
            onChange={handleChange} placeholder="Tu nombre" required
          />
        </div>
        <div className="contact__field">
          <label>Email</label>
          <input
            type="email" name="email" value={form.email}
            onChange={handleChange} placeholder="tu@email.com" required
          />
        </div>
        <div className="contact__field">
          <label>Teléfono / WhatsApp</label>
          <input
            type="tel" name="telefono" value={form.telefono}
            onChange={handleChange} placeholder="300 000 0000"
          />
        </div>
        <div className="contact__field">
          <label>Cuéntanos tu proyecto</label>
          <textarea
            name="mensaje" value={form.mensaje}
            onChange={handleChange}
            placeholder="Tipo de producto, tiraje estimado, especificaciones..."
            rows="5" required
          />
        </div>

        <button type="submit" className="contact__btn" disabled={status === 'sending'}>
          {status === 'sending' ? 'Enviando…' : 'Enviar solicitud'}
        </button>

        {status === 'ok' && (
          <p className="contact__msg contact__msg--ok">
            ✓ Mensaje enviado. Te contactaremos pronto.
          </p>
        )}
        {status === 'error' && (
          <p className="contact__msg contact__msg--error">
            ✗ Error al enviar. Escríbenos directamente al email.
          </p>
        )}
      </form>
    </section>
  )
}
