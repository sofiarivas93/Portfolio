import { Link } from 'react-router-dom'
import { localize, projects } from '../data/projects.js'
import { useLang } from '../i18n.jsx'

const featured = projects.filter((p) => p.featured).sort((a, b) => a.featured - b.featured)

export default function Projects() {
  const { lang, t } = useLang()
  const text = t.projectsSection

  return (
    <section id="proyectos">
      <div className="wrap">
        <h2>{text.title}</h2>
        <p className="lead">{text.lead}</p>
        <div className="projects">
          {featured.map((project, i) => {
            const p = localize(project, lang)
            return (
              <Link key={p.slug} className="project" to={`/home/${p.slug}`}>
                <div className="project-cover" style={{ background: `var(--${p.coverColor})` }}>
                  <small>
                    {String(i + 1).padStart(2, '0')} / {p.discipline}
                  </small>
                  <strong>{p.headline}</strong>
                </div>
                <small className="project-meta">{p.meta}</small>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <span className="project-open">{text.open}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
