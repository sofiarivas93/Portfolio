import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { languages, site } from '../data/content.js'
import { useLang } from '../i18n.jsx'

// "Inicio" lleva a /home sin ancla; el resto, a su sección dentro de /home.
const sectionPath = (id) => (id === 'inicio' ? '/home' : `/home#${id}`)

// Selector de idioma al final de la píldora: "ES ⌄" abre la lista de idiomas.
function LangMenu() {
  const { lang, setLang, t } = useLang()
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const button = useRef(null)
  const current = languages.find((l) => l.code === lang)

  // Se cierra al hacer clic fuera, con Escape o al mover el foco fuera del menú.
  useEffect(() => {
    if (!open) return
    const onPointer = (e) => root.current?.contains(e.target) || setOpen(false)
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    const onFocus = (e) => root.current?.contains(e.target) || setOpen(false)
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    document.addEventListener('focusin', onFocus)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('focusin', onFocus)
    }
  }, [open])

  const choose = (code) => {
    setLang(code)
    setOpen(false)
    button.current?.focus()
  }

  return (
    <div className="lang" ref={root}>
      <button
        ref={button}
        type="button"
        className="lang-toggle"
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`${t.langMenu.label}: ${current.label}`}
        onClick={() => setOpen((o) => !o)}
      >
        {current.short}
        <svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true">
          <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul className="lang-list" aria-label={t.langMenu.label}>
          {languages.map((l) => (
            <li key={l.code}>
              <button type="button" lang={l.code} aria-current={l.code === lang || undefined} onClick={() => choose(l.code)}>
                <span>{l.short}</span>
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

// Píldora de navegación fija y, en la home, los puntos laterales con la sección activa.
export default function Nav({ active = null, showDots = false }) {
  const { nav } = useLang().t
  const on = (id) => (active === id ? 'on' : undefined)

  // Al bajar, la barra superior muestra una franja de fondo para que el contenido no se lea detrás.
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className={scrolled ? 'top scrolled' : 'top'}>
        <Link className="name" to="/home">
          {site.name}
        </Link>
        <nav className="pill" aria-label={nav.ariaLabel}>
          {nav.sections.map((s) => (
            <Link key={s.id} className={on(s.id)} to={sectionPath(s.id)}>
              {s.label}
            </Link>
          ))}
          <LangMenu />
        </nav>
      </div>

      {showDots && (
        <nav className="dots" aria-hidden="true">
          {nav.sections.map((s) => (
            <Link key={s.id} className={on(s.id)} to={sectionPath(s.id)} tabIndex={-1}>
              <span>{s.dot}</span>
              <i></i>
            </Link>
          ))}
        </nav>
      )}
    </>
  )
}
