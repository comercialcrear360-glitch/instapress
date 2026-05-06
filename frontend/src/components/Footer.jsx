import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <span className="footer__logo">INSTAPRESS</span>
        <span className="footer__tagline">Impresión Offset de Precisión · Medellín, Colombia</span>
      </div>
      <div className="footer__line" />
      <p className="footer__copy">© {new Date().getFullYear()} Instapress. Todos los derechos reservados.</p>
    </footer>
  )
}
