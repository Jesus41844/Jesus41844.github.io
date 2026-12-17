export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];

export const otherLocale: Record<Locale, Locale> = {
  es: 'en',
  en: 'es',
};

interface Copy {
  htmlLang: string;
  name: string;
  role: string;
  location: string;
  /** Zona horaria, tal como aparece en un horario impreso. */
  zone: string;
  skip: string;
  navLang: string;
  thesis: string;
  availability: string;
  gridAria: string;
  navAria: string;
  navProjects: string;
  navOrg: string;
  navWork: string;
  navPart: string;
  navCert: string;
  navContact: string;
  ctaEmail: string;
  cvSoon: string;
  projectsLabel: string;
  projectsIntro: string;
  otherLabel: string;
  orgLabel: string;
  workLabel: string;
  partLabel: string;
  certLabel: string;
  aboutLabel: string;
  demo: string;
  code: string;
  privateCode: string;
  moreLabel: string;
  shotCaption: string;
  noShot: string;
  contactLabel: string;
  contactBody: string;
  builtWith: string;
  sourceLink: string;
}

export const copy: Record<Locale, Copy> = {
  es: {
    htmlLang: 'es',
    name: 'Jesús de Gracia',
    role: 'Desarrollador de software',
    location: 'Panamá',
    zone: 'UTC−5',
    skip: 'Saltar al contenido',
    navLang: 'English',
    thesis: 'Software para cuando la realidad no encaja en el papel.',
    availability: 'Busco pasantía en robótica, IA o ML desde febrero de 2027.',
    gridAria:
      'Una semana tipo: cada color es una aplicación y el círculo marca la franja que quedó libre para todos',
    navAria: 'Secciones',
    navProjects: 'Proyectos',
    navOrg: 'Agrupaciones',
    navWork: 'Laboral',
    navPart: 'Participaciones',
    navCert: 'Certificaciones',
    navContact: 'Contacto',
    ctaEmail: 'Escríbeme',
    cvSoon: 'CV en PDF · pronto',
    projectsLabel: 'Proyectos destacados',
    projectsIntro:
      'Cada uno nació de un supuesto que resultó falso: que una pizarra Huawei solo se deja usar desde Kylin, que un hueco de cinco minutos es tiempo libre, que un iPad de 2013 ya no sirve.',
    otherLabel: 'Otros proyectos',
    orgLabel: 'Agrupaciones',
    workLabel: 'Laboral',
    partLabel: 'Participaciones',
    certLabel: 'Certificaciones',
    aboutLabel: 'Sobre mí',
    demo: 'Abrir la app',
    code: 'Código',
    privateCode: 'Repositorio privado',
    moreLabel: 'Detalles',
    shotCaption: 'captura real',
    noShot: 'sin captura',
    contactLabel: 'Hablemos',
    contactBody:
      'Si tu equipo tiene un problema donde el software tiene que entender algo del mundo físico, escríbeme y te cuento cómo lo abordaría.',
    builtWith: 'Hecho con Astro',
    sourceLink: 'código en GitHub',
  },
  en: {
    htmlLang: 'en',
    name: 'Jesús de Gracia',
    role: 'Software developer',
    location: 'Panama',
    zone: 'UTC−5',
    skip: 'Skip to content',
    navLang: 'Español',
    thesis: 'Software for when reality does not fit on paper.',
    availability: 'Looking for an internship in robotics, AI or ML from February 2027.',
    gridAria:
      'A typical week: each color is an application and the circle marks the slot that was left free for everyone',
    navAria: 'Sections',
    navProjects: 'Projects',
    navOrg: 'Organizations',
    navWork: 'Employment',
    navPart: 'Participations',
    navCert: 'Certifications',
    navContact: 'Contact',
    ctaEmail: 'Email me',
    cvSoon: 'CV as PDF · soon',
    projectsLabel: 'Featured projects',
    projectsIntro:
      'Each one started from an assumption that turned out to be false: that a Huawei whiteboard can only be used from Kylin, that a five-minute gap is free time, that a 2013 iPad is no longer good for anything.',
    otherLabel: 'Other projects',
    orgLabel: 'Organizations',
    workLabel: 'Employment',
    partLabel: 'Participations',
    certLabel: 'Certifications',
    aboutLabel: 'About',
    demo: 'Open the app',
    code: 'Code',
    privateCode: 'Private repository',
    moreLabel: 'Details',
    shotCaption: 'real screenshot',
    noShot: 'no screenshot',
    contactLabel: 'Let’s talk',
    contactBody:
      'If your team has a problem where software has to make sense of something in the physical world, write to me and I will tell you how I would approach it.',
    builtWith: 'Built with Astro',
    sourceLink: 'source on GitHub',
  },
};

export const links = {
  github: 'https://github.com/Jesus41844',
  linkedin: 'https://www.linkedin.com/in/jesus-de-gracia-a1750a230/',
  email: 'degraciajesus831@gmail.com',
} as const;
