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
  navProjects: string;
  navExperience: string;
  navAbout: string;
  navContact: string;
  navLang: string;
  heroBadge: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSub: string;
  ctaEmail: string;
  ctaLinkedin: string;
  ctaGithub: string;
  gridCaption: string;
  gridFree: string;
  gridNote: string;
  projectsLabel: string;
  projectsIntro: string;
  demo: string;
  code: string;
  noDemo: string;
  privateCode: string;
  experienceLabel: string;
  experienceIntro: string;
  orgLabel: string;
  orgIntro: string;
  workLabel: string;
  workIntro: string;
  partLabel: string;
  partIntro: string;
  certLabel: string;
  certIntro: string;
  navPart: string;
  aboutLabel: string;
  shotCaption: string;
  noShot: string;
  stackLabel: string;
  techLabel: string;
  contactLabel: string;
  contactBody: string;
  langSwitch: string;
  footerNote: string;
}

export const copy: Record<Locale, Copy> = {
  es: {
    htmlLang: 'es',
    name: 'Jesús de Gracia',
    role: 'Desarrollador de software',
    location: 'Panamá',
    zone: 'UTC−5',
    skip: 'Saltar al contenido',
    navProjects: 'Proyectos',
    navExperience: 'Experiencia',
    navAbout: 'Sobre mí',
    navContact: 'Contacto',
    navLang: 'English',
    heroBadge: 'En busca de una pasantía',
    heroEyebrow: 'Siete aplicaciones · una misma pregunta',
    heroHeadline: 'Software para cuando la realidad no encaja en el papel.',
    heroSub:
      'Cada proyecto aquí nació de un supuesto que resultó falso: que la quincena dura quince días, que un hueco de cinco minutos es tiempo libre, que las tareas de la semana caben en un mensaje. Escribo software que modela la realidad en lugar del calendario ideal.',
    ctaEmail: 'Escríbeme',
    ctaLinkedin: 'LinkedIn',
    ctaGithub: 'GitHub',
    gridCaption:
      'Una semana tipo. Cada color es una aplicación; los espacios en blanco son lo que queda libre.',
    gridFree: 'Libre',
    gridNote:
      'Cuando veinte personas cruzan sus horarios, alguien tiene que señalar la franja que sí funciona. Eso fue lo primero que programé.',
    projectsLabel: 'Proyectos',
    projectsIntro:
      'Siete aplicaciones que se usaron de verdad, no ejercicios de clase. Una se puede abrir ahora mismo.',
    demo: 'Abrir la app',
    code: 'Código',
    noDemo: 'Sin demo pública',
    privateCode: 'Código privado',
    experienceLabel: 'Experiencia · 04',
    experienceIntro:
      'Dos de estas herramientas las construí para las organizaciones donde tengo cargo. Y dos de los cargos no son un trabajo: es dirigir una agrupación y organizar un congreso.',
    orgLabel: 'Organizaciones',
    orgIntro:
      'Tres cargos sin nómina, en dos organizaciones estudiantiles y un congreso. De dos de ellos salieron herramientas que siguen en uso.',
    workLabel: 'Experiencia laboral',
    workIntro: 'Trabajo con nómina, medio tiempo, en un laboratorio.',
    partLabel: 'Participaciones',
    partIntro:
      'Hackatones, talleres, paneles y congresos, como participante, organizador o expositor.',
    certLabel: 'Certificaciones',
    certIntro:
      'Horas y constancias de lo que hice fuera del aula, con la entidad que las emitió.',
    navPart: 'Participaciones',
    aboutLabel: 'Sobre mí',
    shotCaption: 'captura real',
    noShot: 'sin captura',
    stackLabel: 'Con qué está hecho',
    techLabel: 'Tecnologías',
    contactLabel: 'Contacto',
    contactBody:
      'Busco una pasantía en robótica, IA o machine learning a partir de febrero de 2027. Si tu equipo tiene un problema donde el software tiene que entender algo del mundo físico, escríbeme y te cuento cómo lo abordaría.',
    langSwitch: 'Español',
    footerNote: 'Astro · MIT',
  },
  en: {
    htmlLang: 'en',
    name: 'Jesús de Gracia',
    role: 'Software developer',
    location: 'Panama',
    zone: 'UTC−5',
    skip: 'Skip to content',
    navProjects: 'Projects',
    navExperience: 'Experience',
    navAbout: 'About',
    navContact: 'Contact',
    navLang: 'Español',
    heroBadge: 'Looking for an internship',
    heroEyebrow: 'Seven applications · the same question',
    heroHeadline: 'Software for when reality does not fit on paper.',
    heroSub:
      'Every project here started from an assumption that turned out to be false: that a pay period lasts fifteen days, that a five-minute gap is free time, that the week’s tasks fit in one message. I write software that models reality instead of the ideal calendar.',
    ctaEmail: 'Email me',
    ctaLinkedin: 'LinkedIn',
    ctaGithub: 'GitHub',
    gridCaption:
      'A typical week. Each color is an application; the empty cells are what is left free.',
    gridFree: 'Free',
    gridNote:
      'When twenty people cross their timetables, someone has to point at the slot that actually works. That was the first thing I programmed.',
    projectsLabel: 'Projects',
    projectsIntro:
      'Seven applications that were actually used, not class exercises. One of them is live right now.',
    demo: 'Open the app',
    code: 'Code',
    noDemo: 'No public demo',
    privateCode: 'Private code',
    experienceLabel: 'Experience · 04',
    experienceIntro:
      'Two of these tools I built for the organizations where I hold a position. And two of the entries below are not jobs: running a student group and organizing a congress.',
    orgLabel: 'Organizations',
    orgIntro:
      'Three unpaid positions, across two student organizations and one congress. Two of them produced tools that are still in use.',
    workLabel: 'Employment',
    workIntro: 'A paid job, part time, in a lab.',
    partLabel: 'Participations',
    partIntro:
      'Hackathons, workshops, panels and congresses, as a participant, an organizer or a speaker.',
    certLabel: 'Certifications',
    certIntro:
      'Hours and certificates for the work I did outside the classroom, with whoever issued them.',
    navPart: 'Participations',
    aboutLabel: 'About',
    shotCaption: 'real screenshot',
    noShot: 'no screenshot',
    stackLabel: 'Built with',
    techLabel: 'Technologies',
    contactLabel: 'Contact',
    contactBody:
      'I am looking for an internship in robotics, AI or machine learning starting February 2027. If your team has a problem where software has to make sense of something in the physical world, write to me and I will tell you how I would approach it.',
    langSwitch: 'Español',
    footerNote: 'Astro · MIT',
  },
};

export const links = {
  github: 'https://github.com/Jesus41844',
  githubHandle: 'github.com/Jesus41844',
  linkedin: 'https://www.linkedin.com/in/jesus-de-gracia-a1750a230/',
  linkedinHandle: 'in/jesus-de-gracia-a1750a230',
  /** Con esto el CTA de email del hero se renderiza; vacio, no sale. */
  email: 'degraciajesus831@gmail.com',
} as const;

/** Nombres largos de los dias, para el texto que solo lee el lector de pantalla. */
export const weekDayFull: Record<Locale, string[]> = {
  es: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'],
  en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
};

/** Etiqueta del encabezado de la columna de horas. */
export const weekHourLabel: Record<Locale, string> = {
  es: 'Hora',
  en: 'Hour',
};
