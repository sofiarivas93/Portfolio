import { useEffect } from 'react'

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Tiempo sin eventos de rueda para dar por terminado un gesto (absorbe la inercia del trackpad).
const QUIET_MS = 220
// Tope de seguridad por si el scroll nunca se detiene; igual se espera a que termine el gesto.
const MAX_LOCK_MS = 1600

const KEYS = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }

// Sección a la que hay que saltar desde la posición actual, o undefined si hay que dejar el scroll normal.
// Si la siguiente sección todavía está a más de una pantalla (sección más alta que la ventana),
// se deja el scroll normal hasta que aparezca.
function findTarget(dir) {
  const y = window.scrollY
  const h = window.innerHeight
  const tops = [...document.querySelectorAll('main > section')].map((s) => Math.round(s.getBoundingClientRect().top + y))
  if (dir > 0) {
    const next = tops.find((t) => t > y + 1)
    return next !== undefined && next - y <= h ? next : undefined
  }
  const prev = tops.findLast((t) => t < y - 1)
  return prev !== undefined && y - prev <= h ? prev : undefined
}

// Rueda de mouse: avanza por líneas (Firefox) o por "muescas" de 120 con un salto grande (Chrome, Edge, Safari).
// El trackpad manda muchos deltas pequeños que no son múltiplos de 120.
function isMouseWheel(e) {
  if (e.deltaMode !== 0) return true
  return Boolean(e.wheelDeltaY) && e.wheelDeltaY % 120 === 0 && Math.abs(e.deltaY) >= 50
}

// Home: cada giro de la rueda del mouse (o flecha / Re Pág / Av Pág / Espacio) lleva directo a la sección siguiente o anterior.
export default function useSectionPaging() {
  useEffect(() => {
    let locked = false
    let lastInput = 0
    let lastPad = -Infinity
    let timer

    const jump = (target) => {
      locked = true
      const start = performance.now()
      let lastY = window.scrollY
      window.scrollTo({ top: target, behavior: reducedMotion() ? 'instant' : 'smooth' })

      // Libera cuando el scroll se detuvo y el gesto terminó.
      const check = () => {
        const now = performance.now()
        const y = window.scrollY
        const still = Math.abs(y - lastY) < 1
        lastY = y
        const arrived = (still && now - start > 300) || now - start > MAX_LOCK_MS
        if (arrived && now - lastInput > QUIET_MS) {
          locked = false
        } else {
          timer = setTimeout(check, 60)
        }
      }
      timer = setTimeout(check, 60)
    }

    const onWheel = (e) => {
      const now = performance.now()
      // Trackpad: scroll normal durante todo el gesto, aunque algún evento parezca de rueda.
      if (!isMouseWheel(e) || now - lastPad < QUIET_MS) {
        lastPad = now
        return
      }
      if (e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return
      lastInput = now
      if (locked) {
        e.preventDefault()
        return
      }
      const target = findTarget(Math.sign(e.deltaY))
      if (target === undefined) return
      e.preventDefault()
      jump(target)
    }

    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.defaultPrevented) return
      const el = e.target
      if (el.closest?.('input, textarea, select, [contenteditable="true"]')) return
      let dir = KEYS[e.key]
      if (e.key === ' ') {
        if (el.closest?.('button, a, summary')) return
        dir = e.shiftKey ? -1 : 1
      }
      if (!dir) return
      lastInput = performance.now()
      if (locked) {
        e.preventDefault()
        return
      }
      const target = findTarget(dir)
      if (target === undefined) return
      e.preventDefault()
      jump(target)
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
    }
  }, [])
}
