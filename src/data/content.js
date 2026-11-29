// Textos del sitio en español (es) e inglés (en). Los componentes los leen con useLang() (src/i18n.jsx).

// Datos que no cambian con el idioma.
export const site = {
  name: 'Sofia Rivas',
  email: 'sofiarivas1993@gmail.com',
  cv: 'assets/Sofia-Rivas-CV.pdf',
  footer: '© 2026 Sofia Rivas',
}

// Idiomas disponibles, en el orden del menú.
export const languages = [
  { code: 'es', short: 'ES', label: 'Español' },
  { code: 'en', short: 'EN', label: 'English' },
]

// id de sección: ancla en la URL (/home#proyectos). Es la misma en los dos idiomas.
const es = {
  title: 'Sofia Rivas — Product Designer e Ingeniera de Software',
  langMenu: { label: 'Idioma' },
  nav: {
    ariaLabel: 'Principal',
    sections: [
      { id: 'inicio', label: 'Inicio', dot: 'hola' },
      { id: 'proyectos', label: 'Proyectos', dot: 'proyectos' },
      { id: 'sobre-mi', label: 'Sobre mí', dot: 'sobre mí' },
    ],
  },
  hero: {
    hello: 'Hola, soy Sofia',
    title: 'Diseño productos digitales con propósito.',
    sub: 'Transformo problemas complejos en experiencias digitales claras, útiles y accesibles.',
    // color: fondo de la tarjeta (rose, sage-deep, mustard; ver styles.css).
    skills: [
      {
        title: 'Diseño de ecosistemas complejos.',
        text: 'Diseño productos que conectan personas, procesos y organizaciones, transformando flujos empresariales complejos en experiencias coherentes.',
        color: 'rose',
      },
      {
        title: 'Investigar antes de decidir',
        text: 'Valido hipótesis y decisiones de diseño mediante investigación UX, prototipos y pruebas de usabilidad.',
        color: 'sage-deep',
      },
      {
        title: 'Diseño con impacto real.',
        text: 'Conecto las necesidades de las personas con soluciones tecnológicas que mejoran experiencias, procesos y servicios.',
        color: 'mustard',
      },
    ],
    photo: {
      src: 'assets/sofia-hero.jpg',
      alt: 'Sofia Rivas sonriendo, sentada en un sofá azul junto a un ventanal',
      caption: 'Figma offices, San Francisco, EE. UU.',
    },
  },
  projectsSection: {
    title: 'Proyectos',
    lead: 'Algunos de los proyectos en los que he trabajado…',
    open: 'Ver caso de estudio →',
  },
  about: {
    title: 'Sobre mí',
    paragraphs: [
      'Tengo más de 8 años de experiencia diseñando y desarrollando productos digitales para los sectores financiero, de salud, público y educativo.',
      'Combino mis conocimientos en desarrollo, diseño de producto e investigación para crear experiencias que mejoren la vida de los usuarios.',
    ],
    cta: '¿Tienes una idea para un proyecto? ¡Trabajemos juntos!',
    email: 'Email',
    links: [{ label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/sofianoeliarivas/' }],
    cvLink: 'Descarga mi CV',
    photo: {
      src: 'assets/sofia.jpg',
      alt: 'Sofia Rivas en Figma Config 2026',
      caption: 'Figma Config 2026, San Francisco',
    },
    career: {
      title: 'Trayectoria',
      items: [
        { role: 'Product Designer', place: 'ITTI SAE' },
        { role: 'UX/UI Designer', place: 'ONNIX y MentorMate LATAM' },
        { role: 'Front End Developer', place: 'MentorMate LATAM' },
        { role: 'Ing. en Informática', place: 'Universidad Nacional de Asunción' },
      ],
    },
  },
}

const en = {
  title: 'Sofia Rivas — Product Designer & Software Engineer',
  langMenu: { label: 'Language' },
  nav: {
    ariaLabel: 'Main',
    sections: [
      { id: 'inicio', label: 'Home', dot: 'hello' },
      { id: 'proyectos', label: 'Projects', dot: 'projects' },
      { id: 'sobre-mi', label: 'About me', dot: 'about me' },
    ],
  },
  hero: {
    hello: 'Hi, I’m Sofia',
    title: 'I design digital products with purpose.',
    sub: 'I turn complex problems into clear, useful and accessible digital experiences.',
    skills: [
      {
        title: 'Designing complex ecosystems.',
        text: 'I design products that connect people, processes and organizations, turning complex business workflows into coherent experiences.',
        color: 'rose',
      },
      {
        title: 'Research before deciding',
        text: 'I validate hypotheses and design decisions through UX research, prototypes and usability testing.',
        color: 'sage-deep',
      },
      {
        title: 'Design with real impact.',
        text: 'I connect people’s needs with technology solutions that improve experiences, processes and services.',
        color: 'mustard',
      },
    ],
    photo: {
      src: 'assets/sofia-hero.jpg',
      alt: 'Sofia Rivas smiling, sitting on a blue sofa next to a large window',
      caption: 'Figma offices, San Francisco, USA',
    },
  },
  projectsSection: {
    title: 'Projects',
    lead: 'Some of the projects I’ve worked on…',
    open: 'View case study →',
  },
  about: {
    title: 'About me',
    paragraphs: [
      'I have more than 8 years of experience designing and building digital products for the financial, healthcare, public and education sectors.',
      'I combine my background in development, product design and research to create experiences that improve people’s lives.',
    ],
    cta: 'Have an idea for a project? Let’s work together!',
    email: 'Email',
    links: [{ label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/sofianoeliarivas/' }],
    cvLink: 'Download my CV',
    photo: {
      src: 'assets/sofia.jpg',
      alt: 'Sofia Rivas at Figma Config 2026',
      caption: 'Figma Config 2026, San Francisco',
    },
    career: {
      title: 'Career',
      items: [
        { role: 'Product Designer', place: 'ITTI SAE' },
        { role: 'UX/UI Designer', place: 'ONNIX and MentorMate LATAM' },
        { role: 'Front End Developer', place: 'MentorMate LATAM' },
        { role: 'Computer Engineering', place: 'National University of Asunción' },
      ],
    },
  },
}

// Etiquetas fijas de la página de caso de estudio. El contenido de cada caso está en projects.js
// (español) y projects-en.js (inglés).
const caseStudyEs = {
  back: 'Volver a proyectos',
  questions: 'Las preguntas que guiaron el rediseño',
  role: 'Mi rol',
  pending: 'Contenido pendiente.',
  sections: {
    context: 'Contexto',
    problem: 'Problema',
    role: 'Mi rol',
    process: 'Proceso',
    findings: 'Descubrimientos',
    decisions: 'Decisiones de diseño',
    solution: 'Solución',
    results: 'Resultados',
    learnings: 'Aprendizajes',
    publications: 'Publicaciones',
    nextSteps: 'Siguientes pasos',
    images: 'Imágenes',
  },
  summary: 'Resumen del proyecto',
  methods: 'Métodos',
  tested: 'Lo que mostró la prueba:',
  change: 'Cambios tras la prueba:',
  mockup: 'Mockup en Figma',
  zoom: 'Detalle ampliado del mockup',
  next: 'Siguiente proyecto',
  image: 'imagen',
  notFound: {
    title: 'No encontré este proyecto.',
    text: 'Puede que el enlace esté mal escrito o que el proyecto ya no exista.',
  },
}

const caseStudyEn = {
  back: 'Back to projects',
  questions: 'The questions that guided the redesign',
  role: 'My role',
  pending: 'Content coming soon.',
  sections: {
    context: 'Context',
    problem: 'Problem',
    role: 'My role',
    process: 'Process',
    findings: 'Findings',
    decisions: 'Design decisions',
    solution: 'Solution',
    results: 'Results',
    learnings: 'Learnings',
    publications: 'Publications',
    nextSteps: 'Next steps',
    images: 'Images',
  },
  summary: 'Project summary',
  methods: 'Methods',
  tested: 'What testing showed:',
  change: 'Changes after testing:',
  mockup: 'Figma mockup',
  zoom: 'Zoomed-in detail of the mockup',
  next: 'Next project',
  image: 'image',
  notFound: {
    title: 'I couldn’t find this project.',
    text: 'The link may be misspelled, or the project may no longer exist.',
  },
}

export const content = {
  es: { ...es, caseStudy: caseStudyEs },
  en: { ...en, caseStudy: caseStudyEn },
}
