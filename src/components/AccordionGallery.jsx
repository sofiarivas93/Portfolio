import { useRef, useState } from 'react'
import Photo from './Photo.jsx'

// Galería en acordeón (basada en AccordionGallery de React Bits, sin gsap): el panel activo se expande
// y los demás quedan como franjas. Se activa al pasar el mouse, al hacer clic o con las flechas del teclado.
// En móvil los paneles se apilan en vertical.
//
// items: [{ src, alt, label, tag }]. tag (opcional) se muestra arriba en cada panel, por ejemplo el número de paso.
// expandRatio: fracción del ancho (o alto en móvil) que ocupa el panel activo.
export default function AccordionGallery({ items, defaultIndex = 0, expandRatio = 0.52, label }) {
  const count = items.length
  const [active, setActive] = useState(Math.min(Math.max(defaultIndex, 0), count - 1))
  const buttons = useRef([])

  // flex-grow del panel activo para que ocupe expandRatio del total (los demás valen 1).
  const r = Math.min(Math.max(expandRatio, 0.2), 0.9)
  const grow = count > 1 ? (r * (count - 1)) / (1 - r) : 1

  const move = (to) => {
    const i = (to + count) % count
    setActive(i)
    buttons.current[i]?.focus()
  }

  const onKeyDown = (i, e) => {
    const keys = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: count - 1 }
    if (!(e.key in keys)) return
    e.preventDefault()
    e.stopPropagation()
    move(keys[e.key])
  }

  return (
    <ul className="accordion" style={{ '--expand': r }} aria-label={label}>
      {items.map((item, i) => {
        const isActive = i === active
        return (
          <li
            key={item.src}
            className={isActive ? 'accordion-panel on' : 'accordion-panel'}
            style={{ flexGrow: isActive ? grow : 1 }}
            // Solo si el mouse se movió: al cambiar el tamaño de los paneles, otro queda bajo el cursor quieto.
            onPointerMove={(e) => {
              if (e.pointerType === 'mouse' && (e.movementX || e.movementY) && !isActive) setActive(i)
            }}
          >
            <button
              ref={(el) => (buttons.current[i] = el)}
              type="button"
              className="accordion-button"
              aria-pressed={isActive}
              aria-label={item.alt || item.label}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(i, e)}
            >
              <span className="accordion-media">
                <Photo src={item.src} alt={item.alt} />
              </span>
              {item.tag && (
                <span className="accordion-tag" aria-hidden="true">
                  {item.tag}
                </span>
              )}
              <span className="accordion-label" aria-hidden="true">
                {item.label}
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
