import { createContext, useContext, useEffect, useState } from 'react'
import { content } from './data/content.js'

const STORAGE_KEY = 'lang'
const supported = Object.keys(content)

// 1) El idioma que la persona eligió antes en el menú. 2) El primer idioma del navegador que tengamos.
// 3) Si el navegador está en otro idioma, inglés.
function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (supported.includes(saved)) return saved
  } catch {
    // localStorage bloqueado: se usa el idioma del navegador.
  }
  const prefs = navigator.languages?.length ? navigator.languages : [navigator.language]
  for (const pref of prefs) {
    const code = pref?.slice(0, 2).toLowerCase()
    if (supported.includes(code)) return code
  }
  return 'en'
}

const LangContext = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = (code) => {
    setLangState(code)
    try {
      localStorage.setItem(STORAGE_KEY, code)
    } catch {
      // Sin localStorage la elección dura solo esta visita.
    }
  }

  return <LangContext.Provider value={{ lang, setLang, t: content[lang] }}>{children}</LangContext.Provider>
}

// { lang, setLang, t }: t son los textos del idioma activo (ver src/data/content.js).
export const useLang = () => useContext(LangContext)
