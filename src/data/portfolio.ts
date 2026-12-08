export type ProjectCategory =
  | "Gobierno"
  | "Educación"
  | "Web"
  | "Infraestructura";

export type Project = {
  id: string;
  title: string;
  description: string;
  categories: ProjectCategory[];
  tags: string[];
  url?: string;
  image?: string;
};

export const portfolio = {
  site: {
    title: "José Luis Farías | Portafolio",
    description:
      "Líder Técnico de Sistemas e Infraestructura y Desarrollador Full Stack. Más de 10 años construyendo, operando y asegurando sistemas para el sector público y privado: arquitectura, código, servidores y equipo.",
    locale: "es_MX",
    ogImage: "og.png",
  },
  person: {
    name: "José Luis Farías",
    shortName: "JF",
    title:
      "Líder Técnico de Sistemas e Infraestructura | Desarrollador Full Stack",
    tagline:
      "Más de 10 años construyendo, operando y asegurando sistemas para el sector público y privado: arquitectura, código, servidores y equipo.",
    location: "Xalapa, Veracruz",
    avatarPath: "avatar.webp",
    resumePath: "cv/CV_Jose_Luis_Farias.pdf",
    linkedin: "https://www.linkedin.com/in/jos%C3%A9-luis-far%C3%ADas/",
    github: "https://github.com/jfi1000",
  },
  nav: [
    { label: "Inicio", href: "#inicio" },
    { label: "Sobre mí", href: "#sobre-mi" },
    { label: "Experiencia", href: "#experiencia" },
    { label: "Proyectos", href: "#proyectos" },
    { label: "Educación", href: "#educacion" },
    { label: "Contacto", href: "#contacto" },
  ],
  hero: {
    stats: [
      { value: "+10", label: "años de experiencia" },
      { value: "Full stack", label: "+ liderazgo técnico" },
      { value: "+3", label: "instituciones con sistemas en operación" },
    ],
  },
  about: {
    paragraphs: [
      "Desarrollador Full Stack con más de 10 años de experiencia en aplicaciones web, bases de datos y sistemas escalables. Me especializo en soluciones de alta calidad, optimización de procesos y reportes útiles para la toma de decisiones.",
      "He liderado equipos de desarrollo y colaborado en proyectos de impacto institucional y empresarial, entre ellos sistemas para la Fiscalía de Veracruz, CONALEP Veracruz, la UAM y el Ayuntamiento de Xalapa que siguen en operación.",
    ],
    strengths: [
      {
        title: "Liderazgo técnico",
        description:
          "Coordinación de equipos, planeación y seguimiento hasta la entrega.",
        icon: "users",
      },
      {
        title: "Desarrollo Full Stack",
        description:
          "Laravel, PHP, APIs REST, React y React Native.",
        icon: "code",
      },
      {
        title: "Bases de datos",
        description:
          "PostgreSQL, MySQL y MariaDB; diseño, optimización y migración.",
        icon: "database",
      },
      {
        title: "Infraestructura Linux",
        description:
          "AlmaLinux, CentOS, CyberPanel, cPanel/WHM, Apache, Docker y DNS.",
        icon: "server",
      },
      {
        title: "Seguridad",
        description:
          "Respuesta a incidentes, informática forense, auditoría de vulnerabilidades (CVE) y endurecimiento de servidores.",
        icon: "shield",
      },
      {
        title: "Correo institucional",
        description:
          "Postfix, Dovecot, SPF, DKIM, DMARC y certificados TLS.",
        icon: "mail",
      },
    ],
  },
  experience: [
    {
      role: "Fundador y Líder Técnico",
      company: "Xalapasoft",
      location: "Xalapa",
      period: "Dic 2025 – Actual",
      description:
        "Administro la infraestructura web y de correo de varios clientes en AlmaLinux y CyberPanel. Atiendo incidentes de seguridad: eliminación de webshells y cuentas comprometidas, corrección de CVE críticos y endurecimiento con firewall y Fail2ban. Configuro correo con SPF, DKIM y DMARC, y respaldos automáticos. Desarrollo sistemas en Laravel y apps móviles con React Native.",
    },
    {
      role: "Desarrollador Full Stack",
      company: "Universidad Autónoma Metropolitana (UAM)",
      location: "CDMX",
      period: "Jun 2023 – Sep 2025",
      description:
        "Portal UAM 50 años, portales institucionales de Cambio Climático y Monitores de Salud, y componentes de visualización de reportes ejecutivos.",
    },
    {
      role: "Desarrollador Full Stack",
      company: "Freelance",
      location: "Remoto",
      period: "Abr 2022 – May 2023",
      description:
        "Sistemas web a la medida con PHP, Laravel y MySQL. Bootcamp Full Stack de Henry (2023).",
    },
    {
      role: "Jefe de Departamento de Sistemas y Bases de Datos",
      company: "Fiscalía General del Estado de Veracruz",
      location: "Xalapa",
      period: "Ene 2019 – Mar 2022",
      description:
        "Coordiné a más de 30 programadores y más de 10 productos. Plataforma de Carpetas de Investigación. Administración de bases de datos institucionales.",
    },
    {
      role: "Desarrollador de Software",
      company: "CONALEP Veracruz",
      location: "Xalapa",
      period: "Ene 2017 – Dic 2018",
      description:
        "Sistema de envío de calificaciones a tutores, registro de asistencias y Control de Expedientes.",
    },
    {
      role: "Desarrollador de Software",
      company: "Freelance",
      location: "Xalapa",
      period: "Ene 2014 – Dic 2016",
      description: "Sitios y sistemas web con PHP y MySQL.",
    },
    {
      role: "Desarrollador de Software",
      company: "H. Ayuntamiento de Xalapa",
      location: "Xalapa",
      period: "Mar 2012 – Dic 2013",
      description:
        "Sistemas Bachetel, POA, CARE y atención ciudadana.",
    },
  ],
  projectFilters: [
    "Todos",
    "Gobierno",
    "Educación",
    "Web",
    "Infraestructura",
  ] as const,
  projects: [
    {
      id: "almalinux-migration",
      title: "Migración de infraestructura a AlmaLinux",
      description:
        "Migración de los sitios, bases de datos y cuentas de correo de varios clientes desde CentOS 7 a AlmaLinux con CyberPanel, con auditoría de seguridad, correo autenticado y respaldos automáticos.",
      categories: ["Infraestructura"],
      tags: ["AlmaLinux", "CyberPanel", "Postfix", "Seguridad"],
    },
    {
      id: "carpetas-investigacion",
      title: "Plataforma de Carpetas de Investigación",
      description:
        "Sistema crítico de la Fiscalía de Veracruz para el registro, seguimiento y consulta de carpetas de investigación.",
      categories: ["Gobierno"],
      tags: ["PHP", "PostgreSQL"],
    },
    {
      id: "portal-uam-50",
      title: "Portal UAM 50 años",
      description:
        "Sitio oficial de la conmemoración de los 50 años de la UAM, con agenda de eventos y gestión de contenidos.",
      categories: ["Educación"],
      tags: ["PHP", "JavaScript"],
    },
    {
      id: "conalep-sistemas",
      title: "Sistemas académicos de CONALEP Veracruz",
      description:
        "Envío de calificaciones a tutores, registro de asistencias y control de expedientes, en uso actualmente.",
      categories: ["Educación"],
      tags: ["PHP", "MySQL"],
    },
    {
      id: "educacion-futura",
      title: "Educación Futura",
      description:
        "Renovación del portal por su décimo aniversario.",
      categories: ["Educación", "Web"],
      tags: ["WordPress", "Linux"],
      url: "https://www.educacionfutura.org",
    },
    {
      id: "revista-aula",
      title: "Revista Aula",
      description:
        "Revista de periodismo y análisis educativo.",
      categories: ["Educación", "Web"],
      tags: ["WordPress", "Seguridad"],
      url: "https://revistaaula.com",
    },
    {
      id: "jlumx",
      title: "Jlumx",
      description:
        "Portal inmobiliario con catálogo de propiedades en línea.",
      categories: ["Web"],
      tags: ["WordPress", "PHP"],
      url: "https://www.jlumx.com",
    },
    {
      id: "congreso-numet",
      title: "Congreso NUMET",
      description: "Sitio del congreso.",
      categories: ["Web"],
      tags: ["WordPress"],
      url: "https://congresonumet.com",
    },
    {
      id: "stayfy",
      title: "Stayfy",
      description: "Proyecto final del bootcamp de Henry.",
      categories: ["Web"],
      tags: ["React", "Node.js", "Express"],
      url: "https://stayfy-xi.vercel.app",
    },
  ] satisfies Project[],
  education: [
    {
      title: "Licenciatura en Informática",
      institution: "Universidad Veracruzana",
      period: "2008 – 2012",
    },
    {
      title: "Desarrollador Full Stack (bootcamp)",
      institution: "Henry, Argentina",
      period: "2023",
    },
    {
      title: "Diplomado en Bases de Datos",
      institution: "LANIA",
      period: "",
    },
    {
      title: "Diplomado en Ingeniería de Software",
      institution: "LANIA",
      period: "",
    },
    {
      title: "Desarrollo de sistemas con tecnologías Java",
      institution: "CETEQ",
      period: "",
    },
    {
      title: "Certificación en Programación Orientada a Objetos",
      institution: "Develop Talent Technology",
      period: "",
    },
  ],
  xalapasoft: {
    text: "También dirijo Xalapasoft, empresa de desarrollo de software, infraestructura y correo institucional para organizaciones de Xalapa y Veracruz.",
    url: "https://xalapasoft.app",
    cta: "Conocer Xalapasoft",
  },
  contact: {
    email: "jf.izaguirre@gmail.com",
    phone: "228 822 4507",
    whatsapp: {
      display: "+52 228 196 6657",
      url: "https://wa.me/522281966657",
    },
  },
  footer: {
    credit:
      "Plantilla inspirada en el portafolio de Rishikesh S (MIT).",
    templateUrl: "https://github.com/rkeshs/my-portfolio",
  },
} as const;

export type Portfolio = typeof portfolio;
