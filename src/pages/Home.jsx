import { useEffect, useState } from 'react'
import About from '../components/About.jsx'
import Hero from '../components/Hero.jsx'
import Nav from '../components/Nav.jsx'
import Projects from '../components/Projects.jsx'
import { site } from '../data/content.js'
import { useLang } from '../i18n.jsx'
import useSectionAssist from '../useSectionAssist.js'
import useSectionPaging from '../useSectionPaging.js'

// Sección visible en el centro de la pantalla, igual que en la referencia.
function useActiveSection() {
  const [active, setActive] = useState(null)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    document.querySelectorAll('section[id]').forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return active
}

export default function Home() {
  const active = useActiveSection()
  const { t } = useLang()

  useEffect(() => {
    document.title = t.title
  }, [t])

  // Si el scroll se detiene cerca del inicio de una sección, termina de llevar hasta ella.
  useSectionAssist()
  // Rueda del mouse, flechas, Re Pág / Av Pág y Espacio: saltan directo a la sección siguiente o anterior.
  useSectionPaging()

  return (
    <>
      <Nav active={active} showDots />
      <main>
        <Hero />
        <Projects />
        <About />
      </main>
      <footer className="wrap site-footer">{site.footer}</footer>
    </>
  )
}
