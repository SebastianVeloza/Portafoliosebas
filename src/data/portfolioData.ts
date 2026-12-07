export type Language = 'es' | 'en';

export interface LocalizedText {
  es: string;
  en: string;
}

export interface LocalizedList {
  es: string[];
  en: string[];
}

export interface CertificationItem {
  id: string;
  code: string;
  title: LocalizedText;
  issuer: string;
  date: LocalizedText;
  level: 'Expert' | 'Associate' | 'Fundamentals' | 'Specialty';
  featured: boolean;
  credentialUrl?: string;
}

export interface MetricHighlight {
  value: string;
  label: LocalizedText;
  context: LocalizedText;
}

export interface SkillCategory {
  id: 'backend' | 'cloud' | 'databases' | 'frontend';
  title: LocalizedText;
  subtitle: LocalizedText;
  isCore?: boolean;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: LocalizedText;
  period: LocalizedText;
  current?: boolean;
  summary: LocalizedText;
  achievements: LocalizedList;
  projects?: {
    name: string;
    description: LocalizedText;
  }[];
  techStack: string[];
}

export interface CaseStudyProject {
  id: string;
  title: LocalizedText;
  clientOrCompany: string;
  category: LocalizedText;
  impactMetric: LocalizedText;
  problem: LocalizedText;
  architectureSolution: LocalizedText;
  techStack: string[];
  highlights: LocalizedList;
}

export interface EducationItem {
  id: string;
  degree: LocalizedText;
  institution: string;
  period: string;
  type: 'masters' | 'bachelors';
  focus: LocalizedText;
}

export interface ComplementaryItem {
  title: LocalizedText;
  issuer: string;
  date?: LocalizedText;
}

export interface PortfolioData {
  profile: {
    fullName: string;
    shortName: string;
    brandHandle: string;
    role: LocalizedText;
    headline: LocalizedText;
    valueProposition: LocalizedText;
    availabilityBadge: LocalizedText;
    location: string;
    avatarUrl: string;
    cvPdfUrl: string;
    cvDownloadName: string;
    email: string;
    phoneDisplay: string;
    whatsappUrl: string;
    linkedinUrl: string;
    githubUrl: string;
  };
  navigation: {
    id: string;
    label: LocalizedText;
  }[];
  metrics: MetricHighlight[];
  about: {
    title: LocalizedText;
    subtitle: LocalizedText;
    paragraphs: LocalizedList;
    pillars: {
      title: LocalizedText;
      description: LocalizedText;
      icon: 'architecture' | 'cloud' | 'security' | 'observability';
    }[];
    languages: {
      name: LocalizedText;
      level: LocalizedText;
    }[];
  };
  skills: {
    title: LocalizedText;
    subtitle: LocalizedText;
    categories: SkillCategory[];
    methodologies: string[];
  };
  experience: {
    title: LocalizedText;
    subtitle: LocalizedText;
    items: ExperienceItem[];
  };
  projects: {
    title: LocalizedText;
    subtitle: LocalizedText;
    items: CaseStudyProject[];
  };
  educationAndCerts: {
    title: LocalizedText;
    subtitle: LocalizedText;
    education: EducationItem[];
    certifications: CertificationItem[];
    complementary: ComplementaryItem[];
  };
  contact: {
    title: LocalizedText;
    subtitle: LocalizedText;
    ctaHeadline: LocalizedText;
    ctaDescription: LocalizedText;
  };
  ui: {
    downloadCv: LocalizedText;
    contactMe: LocalizedText;
    viewCredentials: LocalizedText;
    verifyCredential: LocalizedText;
    copyEmail: LocalizedText;
    emailCopied: LocalizedText;
    sendViaWhatsapp: LocalizedText;
    sendViaEmail: LocalizedText;
    problemLabel: LocalizedText;
    solutionLabel: LocalizedText;
    impactLabel: LocalizedText;
    keyProjectsLabel: LocalizedText;
    presentLabel: LocalizedText;
    coreBadgeLabel: LocalizedText;
    complementaryLabel: LocalizedText;
    languagesLabel: LocalizedText;
    form: {
      name: LocalizedText;
      subject: LocalizedText;
      message: LocalizedText;
      namePlaceholder: LocalizedText;
      subjectPlaceholder: LocalizedText;
      messagePlaceholder: LocalizedText;
    };
    footerNote: LocalizedText;
  };
}

export const portfolioData: PortfolioData = {
  profile: {
    fullName: 'Juan Sebastián Fernando Veloza Cerón',
    shortName: 'Sebastián Veloza',
    brandHandle: 'sebastian.veloza',
    role: {
      es: 'Senior Backend & Cloud/DevOps Engineer (.NET + Azure)',
      en: 'Senior Backend & Cloud/DevOps Engineer (.NET + Azure)',
    },
    headline: {
      es: 'Arquitectura Backend Escalable, Kubernetes & Automatización Cloud',
      en: 'Scalable Backend Architecture, Kubernetes & Cloud Automation',
    },
    valueProposition: {
      es: 'Más de 5 años diseñando plataformas distribuidas de alta criticidad en .NET / C#, orquestando microservicios en Azure Kubernetes Service (AKS), automatizando infraestructura con Terraform (IaC) y acelerando ciclos de entrega CI/CD.',
      en: '5+ years engineering mission-critical distributed systems in .NET / C#, orchestrating microservices on Azure Kubernetes Service (AKS), automating infrastructure with Terraform (IaC), and accelerating CI/CD delivery.',
    },
    availabilityBadge: {
      es: 'Maestría en DevOps · Azure Expert (AZ-400 & AZ-305)',
      en: "Master's in DevOps · Azure Expert (AZ-400 & AZ-305)",
    },
    location: 'Bucaramanga, Colombia',
    avatarUrl: './avatar.jpg',
    cvPdfUrl: './CV_Juan_Sebastian_Veloza.pdf',
    cvDownloadName: 'CV_Juan_Sebastian_Veloza.pdf',
    email: 'sebastianvelozac@hotmail.com',
    phoneDisplay: '(+57) 319 704 5741',
    whatsappUrl: 'https://wa.me/573197045741',
    linkedinUrl: 'https://www.linkedin.com/in/sebastian-veloza',
    githubUrl: 'https://github.com/SebastianVeloza',
  },

  navigation: [
    { id: 'about', label: { es: 'Perfil', en: 'About' } },
    { id: 'stack', label: { es: 'Stack', en: 'Tech Stack' } },
    { id: 'experience', label: { es: 'Experiencia', en: 'Experience' } },
    { id: 'projects', label: { es: 'Casos de Estudio', en: 'Case Studies' } },
    { id: 'credentials', label: { es: 'Certificaciones', en: 'Credentials' } },
    { id: 'contact', label: { es: 'Contacto', en: 'Contact' } },
  ],

  metrics: [
    {
      value: '5+ años',
      label: { es: 'Experiencia en Producción', en: 'Production Experience' },
      context: { es: '.NET, Microservicios & Cloud', en: '.NET, Microservices & Cloud' },
    },
    {
      value: '-70%',
      label: { es: 'Tiempos de Despliegue CI/CD', en: 'CI/CD Deployment Time' },
      context: { es: 'Pipelines Azure DevOps en Opitech', en: 'Azure DevOps Pipelines at Opitech' },
    },
    {
      value: '-90%',
      label: { es: 'Tiempo de Alta de Clientes', en: 'Client Onboarding Time' },
      context: { es: 'Automatización Portal Clientes (I.A.S)', en: 'Portal Clientes Automation (I.A.S)' },
    },
    {
      value: 'AZ-400 · 305',
      label: { es: 'Microsoft Azure Expert', en: 'Microsoft Azure Expert' },
      context: { es: 'DevOps + Solutions Architect + Maestría', en: "DevOps + Solutions Architect + Master's" },
    },
  ],

  about: {
    title: { es: 'Perfil Ejecutivo', en: 'Executive Profile' },
    subtitle: {
      es: 'Ingeniería orientada a resiliencia, automatización y entrega continua',
      en: 'Engineering focused on resilience, automation, and continuous delivery',
    },
    paragraphs: {
      es: [
        'Soy Ingeniero de Sistemas y Computación con Maestría en Desarrollo y Operaciones (DevOps) por la Universidad de La Rioja (UNIR). Mi especialidad es conectar la arquitectura backend de alto rendimiento en .NET (C#) con infraestructura cloud reproducible en Microsoft Azure y AWS.',
        'En los últimos años he liderado la evolución de sistemas empresariales hacia arquitecturas desacopladas basadas en microservicios, mensajería asíncrona (RabbitMQ, Kafka), caché distribuida con Redis y orquestación productiva en Azure Kubernetes Service (AKS) respaldada por Terraform (IaC).',
        'Trabajo bajo principios de Clean Architecture, seguridad alineada a estándares OWASP (OAuth 2.0, JWT, políticas IAM) y observabilidad continua con Prometheus y Grafana para garantizar plataformas seguras, auditables y listas para escalar.',
      ],
      en: [
        "I am a Systems & Computer Engineer holding a Master's degree in Development and Operations (DevOps) from Universidad de La Rioja (UNIR). My core focus is bridging high-performance .NET (C#) backend architecture with reproducible cloud infrastructure on Microsoft Azure and AWS.",
        'Over the past several years, I have driven the evolution of enterprise platforms toward decoupled microservice architectures, event-driven messaging (RabbitMQ, Kafka), high-traffic Redis caching, and production orchestration on Azure Kubernetes Service (AKS) backed by Terraform (IaC).',
        'I build with Clean Architecture principles, OWASP-aligned API security (OAuth 2.0, JWT, IAM policies), and end-to-end observability using Prometheus and Grafana to deliver resilient, auditable, and scalable systems.',
      ],
    },
    pillars: [
      {
        icon: 'architecture',
        title: { es: 'Arquitectura Distribuida & Clean Code', en: 'Distributed Architecture & Clean Code' },
        description: {
          es: 'Microservicios en .NET/C#, Clean Architecture, CQRS, Event-Driven (RabbitMQ/Kafka) y optimización SQL Server.',
          en: '.NET/C# microservices, Clean Architecture, CQRS, Event-Driven flows (RabbitMQ/Kafka), and SQL Server tuning.',
        },
      },
      {
        icon: 'cloud',
        title: { es: 'Cloud Native & IaC', en: 'Cloud Native & IaC' },
        description: {
          es: 'Aprovisionamiento declarativo con Terraform y Ansible sobre Azure (AKS, ACR, Blob Storage) y AWS (EC2, Lambda, EKS).',
          en: 'Declarative provisioning with Terraform and Ansible across Azure (AKS, ACR, Blob Storage) and AWS (EC2, Lambda, EKS).',
        },
      },
      {
        icon: 'security',
        title: { es: 'Seguridad OWASP & IAM', en: 'OWASP Security & IAM' },
        description: {
          es: 'Endurecimiento de APIs con OAuth 2.0, JWT, cookies HttpOnly, control de acceso IAM y análisis estático continuo.',
          en: 'API hardening with OAuth 2.0, JWT, HttpOnly cookies, IAM policies, and continuous static code analysis.',
        },
      },
      {
        icon: 'observability',
        title: { es: 'CI/CD & Observabilidad', en: 'CI/CD & Observability' },
        description: {
          es: 'Pipelines automatizados en Azure DevOps y GitHub Actions con monitoreo en Grafana y Prometheus para bajo MTTR.',
          en: 'Automated pipelines in Azure DevOps and GitHub Actions paired with Grafana & Prometheus monitoring for low MTTR.',
        },
      },
    ],
    languages: [
      { name: { es: 'Español', en: 'Spanish' }, level: { es: 'Nativo', en: 'Native' } },
      { name: { es: 'Inglés', en: 'English' }, level: { es: 'B2 (Intermedio-Alto)', en: 'B2 (Upper-Intermediate)' } },
    ],
  },

  skills: {
    title: { es: 'Stack Tecnológico', en: 'Technology Stack' },
    subtitle: {
      es: 'Capacidades organizadas por dominio de arquitectura y operación en producción',
      en: 'Capabilities structured by architecture and production operations domain',
    },
    categories: [
      {
        id: 'backend',
        title: { es: 'Backend & Arquitectura', en: 'Backend & Architecture' },
        subtitle: {
          es: 'Diseño de APIs resilientes, microservicios y procesamiento asíncrono',
          en: 'Resilient API design, microservices, and asynchronous processing',
        },
        items: [
          'C# / .NET (.NET Core / .NET 8+)',
          'Clean Architecture',
          'CQRS',
          'Microservicios',
          'Event-Driven Architecture',
          'REST APIs',
          'RabbitMQ',
          'Apache Kafka',
          'WebSockets',
          'Redis (Alto Tráfico)',
          'OAuth 2.0 / JWT / HttpOnly',
          'OWASP & Políticas IAM',
          'Node.js / Java / Spring Boot',
        ],
      },
      {
        id: 'cloud',
        title: { es: 'Cloud & DevOps', en: 'Cloud & DevOps' },
        subtitle: {
          es: 'Core diferenciador: orquestación de contenedores, IaC y entrega continua',
          en: 'Core differentiator: container orchestration, IaC, and continuous delivery',
        },
        isCore: true,
        items: [
          'Azure (AKS, ACR, VNet/VPC, Blob Storage, Key Vault)',
          'AWS (EC2, Lambda, EKS)',
          'Google Cloud',
          'Kubernetes & Docker',
          'Terraform (IaC)',
          'Ansible & Packer',
          'Azure DevOps',
          'GitHub Actions',
          'AWS CodePipeline',
          'Grafana & Prometheus',
          'Bash Scripting',
          'IIS',
        ],
      },
      {
        id: 'databases',
        title: { es: 'Bases de Datos & Caché', en: 'Databases & Caching' },
        subtitle: {
          es: 'Modelado relacional, tuning de consultas y baja latencia',
          en: 'Relational modeling, query tuning, and low-latency caching',
        },
        items: [
          'SQL Server (Optimización y Modelado)',
          'PostgreSQL',
          'MySQL',
          'Redis',
          'MongoDB / SQLite',
        ],
      },
      {
        id: 'frontend',
        title: { es: 'Frontend Complementario', en: 'Complementary Frontend' },
        subtitle: {
          es: 'Interfaces administrativas y portales empresariales integrados',
          en: 'Integrated administrative dashboards and enterprise portals',
        },
        items: [
          'TypeScript',
          'JavaScript',
          'React.js',
          'TailwindCSS',
          'Blazor',
          'HTML5 / CSS3 / Sass',
          'Bootstrap / Telerik',
        ],
      },
    ],
    methodologies: ['DevOps', 'Agile', 'Scrum (SFPC)', 'GitFlow', 'CI/CD Automation', 'OWASP Security'],
  },

  experience: {
    title: { es: 'Experiencia Profesional', en: 'Professional Experience' },
    subtitle: {
      es: 'Trayectoria enfocada en impacto medible, arquitectura cloud y modernización de sistemas',
      en: 'Track record driven by measurable impact, cloud architecture, and system modernization',
    },
    items: [
      {
        id: 'opitech',
        company: 'Opitech',
        role: {
          es: 'Software & Cloud/DevOps Engineer (.NET + Azure)',
          en: 'Software & Cloud/DevOps Engineer (.NET + Azure)',
        },
        period: { es: 'Febrero 2026 – Actualidad', en: 'February 2026 – Present' },
        current: true,
        summary: {
          es: 'Liderazgo técnico en desarrollo backend .NET, automatización DevOps e infraestructura productiva en Azure Kubernetes Service para plataformas nacionales críticas.',
          en: 'Technical execution across .NET backend engineering, DevOps automation, and production Azure Kubernetes Service infrastructure for mission-critical national platforms.',
        },
        achievements: {
          es: [
            'Reduje en un 70% los tiempos de despliegue mediante la optimización de pipelines CI/CD en Azure DevOps, automatizando pruebas, validaciones y liberaciones.',
            'Administré infraestructura productiva en Azure usando Terraform (IaC), logrando aprovisionamientos repetibles y eliminando errores de configuración manual.',
            'Orquesté aplicaciones basadas en microservicios sobre Azure Kubernetes Service (AKS) y Docker, fortaleciendo la escalabilidad y alta disponibilidad.',
            'Implementé observabilidad de infraestructura y aplicaciones con Grafana, Prometheus y análisis de logs, acelerando la detección y resolución de incidentes.',
            'Incorporé controles de seguridad alineados con OWASP para proteger APIs expuestas y aseguré trazabilidad bajo flujo GitFlow.',
          ],
          en: [
            'Cut deployment times by 70% by redesigning CI/CD pipelines in Azure DevOps with automated testing, validation gates, and release orchestration.',
            'Managed production Azure infrastructure with Terraform (IaC), ensuring repeatable provisioning and eliminating configuration drift.',
            'Orchestrated microservice workloads on Azure Kubernetes Service (AKS) and Docker, boosting platform scalability and availability.',
            'Implemented infrastructure and application monitoring with Grafana, Prometheus, and log analytics, reducing incident detection and resolution times.',
            'Enforced OWASP-aligned security controls on public APIs and maintained full release traceability under GitFlow.',
          ],
        },
        projects: [
          {
            name: 'Agencia Nacional de Seguridad Vial (ANSV)',
            description: {
              es: 'Plataforma nacional que gestiona los flujos, transacciones y módulos del Plan Nacional de Seguridad Vial en Colombia.',
              en: "National platform managing workflows, transactions, and core modules for Colombia's National Road Safety Plan.",
            },
          },
        ],
        techStack: ['Azure', 'AKS', 'Terraform', 'Azure DevOps CI/CD', '.NET / C#', 'Microservicios', 'Redis', 'RabbitMQ', 'SQL Server', 'JWT', 'Grafana', 'Prometheus'],
      },
      {
        id: 'ias-software',
        company: 'I.A.S Software',
        role: {
          es: 'Backend & Cloud Developer (.NET / Azure)',
          en: 'Backend & Cloud Developer (.NET / Azure)',
        },
        period: { es: 'Julio 2024 – Enero 2026', en: 'July 2024 – January 2026' },
        summary: {
          es: 'Desarrollo de portales corporativos de automatización financiera y operación de infraestructura cloud en Azure con contenedores y Terraform.',
          en: 'Engineering enterprise financial automation portals and operating Azure cloud infrastructure with containers and Terraform.',
        },
        achievements: {
          es: [
            'Automaticé de extremo a extremo el flujo de creación de clientes (Portal Clientes), reduciendo el tiempo operativo en un 90%.',
            'Diseñé y evolucioné servicios críticos en .NET / C# para gestión de facturas, proveedores e indicadores financieros.',
            'Implementé y administré recursos clave en Azure: VPC/VNet, Azure Container Registry (ACR), AKS y Azure Blob Storage.',
            'Aseguré las aplicaciones web y APIs mediante autenticación JWT con cookies HttpOnly, despliegues en Docker/Kubernetes/IIS e IaC con Terraform.',
          ],
          en: [
            'Automated the end-to-end client onboarding workflow (Portal Clientes), reducing operational processing time by 90%.',
            'Designed and evolved critical .NET / C# backend services for invoice processing, vendor management, and financial KPIs.',
            'Provisioned and administered core Azure services including VPC/VNet, Azure Container Registry (ACR), AKS, and Azure Blob Storage.',
            'Hardened web APIs using JWT with HttpOnly cookies and automated container deployments across Docker, Kubernetes, IIS, and Terraform.',
          ],
        },
        projects: [
          {
            name: 'Portal Clientes',
            description: {
              es: 'Automatización integral del proceso de creación de clientes (-90% en tiempo operativo).',
              en: 'End-to-end automation of client onboarding (-90% processing time).',
            },
          },
          {
            name: 'Gestor Proveedores',
            description: {
              es: 'Automatización de gestión de facturas e informes entre empresa y clientes.',
              en: 'Automated invoice management and reporting between enterprise and clients.',
            },
          },
          {
            name: 'Portal Causaciones',
            description: {
              es: 'Orquestación de flujo de facturas y generación de indicadores de negocio.',
              en: 'Invoice workflow orchestration and operational indicator generation.',
            },
          },
        ],
        techStack: ['Azure (AKS, ACR, Blob Storage)', 'Terraform', 'Docker', 'Kubernetes', '.NET / C#', 'CI/CD', 'JWT / HttpOnly', 'SQL Server', 'IIS'],
      },
      {
        id: 'control-online',
        company: 'Control Online International',
        role: {
          es: 'Software Developer (.NET / Microservices)',
          en: 'Software Developer (.NET / Microservices)',
        },
        period: { es: 'Noviembre 2023 – Julio 2024', en: 'November 2023 – July 2024' },
        summary: {
          es: 'Modernización arquitectónica del sistema core ControlDoc hacia microservicios y desarrollo de soluciones de facturación electrónica.',
          en: 'Architectural modernization of the core ControlDoc platform toward microservices and delivery of electronic invoicing software.',
        },
        achievements: {
          es: [
            'Ejecuté la reingeniería de ControlDoc migrando módulos heredados hacia una arquitectura moderna basada en microservicios con .NET, Blazor y contenedores.',
            'Desarrollé Formadcol, sistema integral de inventario y facturación electrónica respaldado por SQL Server y autenticación JWT.',
            'Lideré levantamiento de requerimientos, pruebas funcionales, documentación técnica y capacitación a usuarios.',
          ],
          en: [
            'Executed the ControlDoc core reengineering, migrating legacy capabilities to a modern .NET microservices architecture with Blazor and containers.',
            'Built Formadcol, an inventory and electronic invoicing system backed by SQL Server and JWT authentication.',
            'Partnered on requirement discovery, QA testing, technical documentation, and end-user training.',
          ],
        },
        projects: [
          {
            name: 'ControlDoc',
            description: {
              es: 'Reingeniería del sistema documental core hacia tecnologías modernas y microservicios.',
              en: 'Core document platform reengineering into modern technologies and microservices.',
            },
          },
          {
            name: 'Formadcol',
            description: {
              es: 'Sistema empresarial de control de inventario y facturación electrónica.',
              en: 'Enterprise inventory control and electronic invoicing platform.',
            },
          },
        ],
        techStack: ['C# / .NET', 'Blazor', 'Microservicios', 'Docker', 'Kubernetes', 'Azure', 'SQL Server', 'JWT', 'Telerik', 'IIS', 'JavaScript'],
      },
      {
        id: 'gestion-asesoria',
        company: 'Gestión y Asesoría S.A.S',
        role: {
          es: 'Semi-Senior Full-Stack & Cloud Developer',
          en: 'Semi-Senior Full-Stack & Cloud Developer',
        },
        period: { es: 'Noviembre 2022 – Septiembre 2023', en: 'November 2022 – September 2023' },
        summary: {
          es: 'Diseño y entrega de software empresarial a medida multi-lenguaje con despliegue en AWS y mensajería orientada a eventos.',
          en: 'Design and delivery of multi-language custom enterprise solutions on AWS with event-driven messaging.',
        },
        achievements: {
          es: [
            'Construí soluciones escalables personalizadas combinando C#, Java (Spring Boot), Python, Kotlin y React.js según las necesidades del cliente.',
            'Desplegué cargas de trabajo sobre AWS (EC2, Lambda, EKS) integrando colas y streaming de eventos con RabbitMQ y Apache Kafka.',
          ],
          en: [
            'Delivered scalable custom business tools across C#, Java (Spring Boot), Python, Kotlin, and React.js.',
            'Deployed cloud workloads on AWS (EC2, Lambda, EKS) with asynchronous event processing via RabbitMQ and Apache Kafka.',
          ],
        },
        techStack: ['AWS (EC2, Lambda, EKS)', 'RabbitMQ', 'Kafka', 'Java / Spring Boot', 'C#', 'Python', 'React.js', 'Kotlin', 'MySQL'],
      },
      {
        id: 'sistemas-computadores',
        company: 'Sistemas y Computadores S.A.',
        role: {
          es: 'Ingeniero de Desarrollo (Prácticas)',
          en: 'Software Engineering Intern',
        },
        period: { es: 'Mayo 2022 – Noviembre 2022', en: 'May 2022 – November 2022' },
        summary: {
          es: 'Desarrollo y soporte evolutivo para el proyecto Comfenalco aplicando cultura DevOps y control de calidad estática.',
          en: 'Feature development and maintenance for the Comfenalco project under DevOps practices and static quality gates.',
        },
        achievements: {
          es: [
            'Implementé nuevos requerimientos y resolución de incidencias en módulos críticos del portal Comfenalco en .NET / C# y SQL Server.',
            'Apliqué flujo DevOps y análisis de calidad de código con SonarLint.',
          ],
          en: [
            'Implemented new features and bug fixes across Comfenalco portal modules using .NET / C# and SQL Server.',
            'Adopted DevOps workflows and automated code quality checks with SonarLint.',
          ],
        },
        techStack: ['C#', '.NET', 'SQL Server', 'JavaScript', 'jQuery', 'SonarLint', 'DevOps'],
      },
      {
        id: 'mintic',
        company: 'Ministerio TIC (MINTIC2022)',
        role: {
          es: 'Tutor de Programación',
          en: 'Programming Mentor & Instructor',
        },
        period: { es: 'Marzo 2022 – Noviembre 2022', en: 'March 2022 – November 2022' },
        summary: {
          es: 'Formación técnica intensiva en fundamentos de programación, arquitectura backend/web y proyectos reales.',
          en: 'Intensive technical mentorship in programming fundamentals, backend/web architecture, and real-world projects.',
        },
        achievements: {
          es: [
            'Capacité y acompañé a más de 100 estudiantes en lógica, estructuras de datos, algoritmos y desarrollo aplicado.',
            'Guié proyectos integradores en Python, Java (Spring Boot), React.js, Android Studio, SQLite y MongoDB.',
          ],
          en: [
            'Mentored over 100 learners in programming logic, data structures, algorithms, and applied software engineering.',
            'Guided capstone projects across Python, Java (Spring Boot), React.js, Android Studio, SQLite, and MongoDB.',
          ],
        },
        techStack: ['Python', 'Java', 'Spring Boot', 'React.js', 'Android Studio', 'MongoDB', 'SQLite'],
      },
    ],
  },

  projects: {
    title: { es: 'Casos de Estudio Destacados', en: 'Featured Case Studies' },
    subtitle: {
      es: 'Arquitectura aplicada a problemas reales de negocio en producción',
      en: 'Applied software architecture solving real-world production challenges',
    },
    items: [
      {
        id: 'ansv-platform',
        title: {
          es: 'Plataforma Nacional de Seguridad Vial (ANSV)',
          en: 'National Road Safety Platform (ANSV)',
        },
        clientOrCompany: 'Opitech · Sector Público Nacional',
        category: {
          es: 'Microservicios · Kubernetes · Cloud Security',
          en: 'Microservices · Kubernetes · Cloud Security',
        },
        impactMetric: {
          es: '-70% en tiempos de despliegue CI/CD',
          en: '-70% CI/CD deployment lead time',
        },
        problem: {
          es: 'Centralizar con alta disponibilidad y seguridad los flujos, transacciones y módulos operativos del Plan Nacional de Seguridad Vial en Colombia, evitando cuellos de botella en liberaciones y picos de tráfico.',
          en: "Centralize with high availability and security the workflows, transactions, and operational modules of Colombia's National Road Safety Plan while eliminating release bottlenecks and traffic spikes.",
        },
        architectureSolution: {
          es: 'Arquitectura de microservicios en .NET / C# orquestada sobre Azure Kubernetes Service (AKS) con infraestructura declarativa en Terraform. Incorporación de mensajería asíncrona con RabbitMQ, caché distribuida en Redis para alta concurrencia, controles OWASP + JWT y observabilidad con Prometheus y Grafana.',
          en: 'Microservices architecture in .NET / C# orchestrated on Azure Kubernetes Service (AKS) with declarative Terraform infrastructure. Integrated RabbitMQ asynchronous messaging, Redis distributed caching for high concurrency, OWASP + JWT hardening, and Prometheus/Grafana observability.',
        },
        techStack: ['.NET / C#', 'Azure AKS', 'Terraform', 'Azure DevOps', 'RabbitMQ', 'Redis', 'SQL Server', 'JWT / OWASP', 'Prometheus & Grafana'],
        highlights: {
          es: [
            'Despliegues automatizados 70% más rápidos con validaciones continuas.',
            'Infraestructura reproducible multi-entorno mediante Terraform (IaC).',
            'Desacoplamiento por eventos y caché Redis para transacciones concurrentes.',
          ],
          en: [
            '70% faster automated deployments with continuous quality gates.',
            'Reproducible multi-environment infrastructure via Terraform (IaC).',
            'Event-driven decoupling and Redis caching for concurrent transactions.',
          ],
        },
      },
      {
        id: 'ias-financial-ecosystem',
        title: {
          es: 'Ecosistema de Automatización Financiera y Portales',
          en: 'Financial Automation Ecosystem & Portals',
        },
        clientOrCompany: 'I.A.S Software · Suite Corporativa (3 Portales)',
        category: {
          es: 'Automatización Enterprise · Azure Cloud · APIs',
          en: 'Enterprise Automation · Azure Cloud · APIs',
        },
        impactMetric: {
          es: '-90% en tiempo de creación de clientes',
          en: '-90% client onboarding processing time',
        },
        problem: {
          es: 'Procesos manuales lentos y propensos a error en el alta de clientes (Portal Clientes), conciliación de facturas con terceros (Gestor Proveedores) y seguimiento de indicadores contables (Portal Causaciones).',
          en: 'Slow, error-prone manual workflows across client onboarding (Portal Clientes), vendor invoice reconciliation (Gestor Proveedores), and accounting KPI tracking (Portal Causaciones).',
        },
        architectureSolution: {
          es: 'Suite de portales y microservicios en .NET / C# contenerizados con Docker y desplegados en Azure (AKS, ACR, VNet/VPC, Blob Storage) bajo Terraform. Autenticación robusta con JWT + cookies HttpOnly y pipelines CI/CD automatizados sobre SQL Server.',
          en: 'Suite of .NET / C# portals and microservices containerized with Docker and deployed on Azure (AKS, ACR, VNet/VPC, Blob Storage) via Terraform. Secured with JWT + HttpOnly cookies and automated CI/CD over SQL Server.',
        },
        techStack: ['.NET / C#', 'Docker', 'Azure AKS & ACR', 'Blob Storage', 'Terraform', 'SQL Server', 'JWT + HttpOnly', 'CI/CD', 'IIS'],
        highlights: {
          es: [
            'Reducción del 90% en el tiempo operativo de registro y validación de clientes.',
            'Unificación del flujo documental de facturas e indicadores financieros.',
            'Almacenamiento seguro de adjuntos e informes en Azure Blob Storage.',
          ],
          en: [
            '90% reduction in operational client registration and validation time.',
            'Unified invoice workflow orchestration and financial indicator reporting.',
            'Secure document and report storage powered by Azure Blob Storage.',
          ],
        },
      },
      {
        id: 'controldoc-modernization',
        title: {
          es: 'Reingeniería Core ControlDoc & Facturación Formadcol',
          en: 'ControlDoc Core Reengineering & Formadcol Invoicing',
        },
        clientOrCompany: 'Control Online International',
        category: {
          es: 'Modernización Legacy · Microservicios · Blazor',
          en: 'Legacy Modernization · Microservices · Blazor',
        },
        impactMetric: {
          es: 'Migración a Microservicios & Facturación Electrónica',
          en: 'Microservices Migration & Electronic Invoicing',
        },
        problem: {
          es: 'Necesidad de modernizar una plataforma de gestión documental heredada (ControlDoc) con limitaciones de escalabilidad y construir paralelamente un sistema confiable de inventario y facturación electrónica (Formadcol).',
          en: 'Need to modernize a legacy document management core (ControlDoc) facing scalability constraints while building a reliable inventory and electronic invoicing system (Formadcol).',
        },
        architectureSolution: {
          es: 'Reingeniería incremental de ControlDoc hacia microservicios en .NET / C# con interfaces empresariales en Blazor y Telerik, empaquetados en Docker/Kubernetes sobre Azure e IIS. Para Formadcol, diseño transaccional en SQL Server asegurado con tokens JWT.',
          en: 'Incremental reengineering of ControlDoc toward .NET / C# microservices with enterprise Blazor & Telerik interfaces, containerized on Docker/Kubernetes over Azure and IIS. Built Formadcol with transactional SQL Server modeling and JWT security.',
        },
        techStack: ['C# / .NET', 'Blazor', 'Microservicios', 'Docker', 'Kubernetes', 'Azure', 'SQL Server', 'Telerik', 'JWT', 'IIS'],
        highlights: {
          es: [
            'Transición ordenada de arquitectura monolítica a servicios modulares.',
            'Control completo de inventario y emisión de facturación electrónica.',
            'Acompañamiento integral desde análisis técnico hasta adopción de usuarios.',
          ],
          en: [
            'Structured transition from monolithic codebase to modular services.',
            'End-to-end inventory tracking and electronic invoicing compliance.',
            'Full lifecycle ownership from technical analysis to user onboarding.',
          ],
        },
      },
    ],
  },

  educationAndCerts: {
    title: { es: 'Educación y Certificaciones', en: 'Education & Certifications' },
    subtitle: {
      es: 'Respaldo académico de posgrado y credenciales oficiales verificables en la nube',
      en: 'Graduate academic foundation and verifiable official cloud credentials',
    },
    education: [
      {
        id: 'unir-masters',
        type: 'masters',
        degree: {
          es: 'Maestría en Desarrollo y Operaciones (DevOps)',
          en: "Master's Degree in Development and Operations (DevOps)",
        },
        institution: 'Universidad de La Rioja (UNIR)',
        period: 'Mayo 2024 – Octubre 2025',
        focus: {
          es: 'Arquitecturas cloud, integración y despliegue continuo, automatización IaC, observabilidad y cultura DevSecOps.',
          en: 'Cloud architectures, CI/CD automation, Infrastructure as Code, observability, and DevSecOps practices.',
        },
      },
      {
        id: 'upb-engineering',
        type: 'bachelors',
        degree: {
          es: 'Ingeniería en Sistemas y Computación',
          en: 'B.S. in Systems and Computer Engineering',
        },
        institution: 'Universidad Pontificia Bolivariana (UPB)',
        period: '2018 – 2023',
        focus: {
          es: 'Ingeniería de software, estructuras de datos, redes, bases de datos y arquitectura de sistemas.',
          en: 'Software engineering, data structures, computer networks, databases, and systems architecture.',
        },
      },
    ],
    certifications: [
      {
        id: 'az-400',
        code: 'AZ-400',
        title: {
          es: 'Microsoft Certified: DevOps Engineer Expert',
          en: 'Microsoft Certified: DevOps Engineer Expert',
        },
        issuer: 'Microsoft',
        date: { es: 'Agosto 2026', en: 'August 2026' },
        level: 'Expert',
        featured: true,
        credentialUrl:
          'https://learn.microsoft.com/api/credentials/share/en-us/SebastianVeloza-1847/14B567EA2AA061FB?sharingId=EC9FCCAF1092206E',
      },
      {
        id: 'az-305',
        code: 'AZ-305',
        title: {
          es: 'Designing Microsoft Azure Infrastructure Solutions (Solutions Architect Expert)',
          en: 'Designing Microsoft Azure Infrastructure Solutions (Solutions Architect Expert)',
        },
        issuer: 'Microsoft',
        date: { es: 'Agosto 2026', en: 'August 2026' },
        level: 'Expert',
        featured: true,
        credentialUrl:
          'https://learn.microsoft.com/api/credentials/share/en-us/SebastianVeloza-1847/B5D18823669872E0?sharingId=EC9FCCAF1092206E',
      },
      {
        id: 'az-104',
        code: 'AZ-104',
        title: {
          es: 'Microsoft Certified: Azure Administrator Associate',
          en: 'Microsoft Certified: Azure Administrator Associate',
        },
        issuer: 'Microsoft',
        date: { es: 'Enero 2026', en: 'January 2026' },
        level: 'Associate',
        featured: true,
        credentialUrl:
          'https://learn.microsoft.com/api/credentials/share/en-us/SebastianVeloza-1847/E05BD2FADD5829BF?sharingId=EC9FCCAF1092206E',
      },
      {
        id: 'az-900',
        code: 'AZ-900',
        title: {
          es: 'Microsoft Certified: Azure Fundamentals',
          en: 'Microsoft Certified: Azure Fundamentals',
        },
        issuer: 'Microsoft · Credly',
        date: { es: 'Octubre 2024', en: 'October 2024' },
        level: 'Fundamentals',
        featured: false,
        credentialUrl:
          'https://www.credly.com/badges/828366db-fd5f-4cf2-8a0e-0e0e762c6161/linked_in_profile',
      },
      {
        id: 'aws-devops',
        code: 'AWS DevOps',
        title: {
          es: 'DevOps en AWS y Gestión de Proyectos',
          en: 'DevOps on AWS & Project Management',
        },
        issuer: 'AWS / Coursera · Credly',
        date: { es: 'Octubre 2024', en: 'October 2024' },
        level: 'Specialty',
        featured: false,
        credentialUrl: 'https://www.credly.com/badges/57cf1dea-c4ac-4d17-9731-52d15f7b7159',
      },
      {
        id: 'sfpc',
        code: 'SFPC',
        title: {
          es: 'Scrum Foundation Professional Certification',
          en: 'Scrum Foundation Professional Certification',
        },
        issuer: 'CertiProf · Credly',
        date: { es: 'Diciembre 2023', en: 'December 2023' },
        level: 'Specialty',
        featured: false,
        credentialUrl: 'https://www.credly.com/badges/a3778946-8422-4fd8-851d-697d2f09f589',
      },
    ],
    complementary: [
      {
        title: { es: 'Automatización en la Nube AWS', en: 'Cloud Automation on AWS' },
        issuer: 'AWS - Coursera',
        date: { es: 'Octubre 2024', en: 'October 2024' },
      },
      {
        title: { es: 'Liderazgo', en: 'Leadership' },
        issuer: 'MIU City University Miami',
        date: { es: 'Julio 2024', en: 'July 2024' },
      },
      {
        title: { es: 'Administración SQL - MySQL', en: 'SQL & MySQL Administration' },
        issuer: 'Alura Latam',
        date: { es: 'Septiembre 2023', en: 'September 2023' },
      },
      {
        title: { es: 'Backend Java y Spring Boot', en: 'Java & Spring Boot Backend' },
        issuer: 'Alura Latam',
        date: { es: 'Septiembre 2023', en: 'September 2023' },
      },
      {
        title: { es: 'Inglés B2', en: 'English B2 Certificate' },
        issuer: 'EF SET',
        date: { es: 'Octubre 2021', en: 'October 2021' },
      },
      {
        title: { es: 'Ponencia: Desarrollo web de alto nivel', en: 'Speaker: High-Level Web Engineering' },
        issuer: 'Universidad de Pamplona',
      },
    ],
  },

  contact: {
    title: { es: 'Contacto Directo', en: 'Get in Touch' },
    subtitle: {
      es: 'Disponible para roles Senior Backend / Cloud Architect, consultoría DevOps y proyectos de alta escala',
      en: 'Open to Senior Backend / Cloud Architect roles, DevOps consulting, and high-scale engineering initiatives',
    },
    ctaHeadline: {
      es: '¿Construimos infraestructura y software preparado para escalar?',
      en: 'Ready to build resilient software and cloud infrastructure?',
    },
    ctaDescription: {
      es: 'Escríbeme directamente por correo o WhatsApp con el contexto de tu reto técnico o vacante. Respondo en menos de 24 horas.',
      en: 'Reach out via email or WhatsApp with details about your engineering challenge or role. I respond within 24 hours.',
    },
  },

  ui: {
    downloadCv: { es: 'Descargar CV', en: 'Download CV' },
    contactMe: { es: 'Contactar', en: 'Contact Me' },
    viewCredentials: { es: 'Ver Certificaciones', en: 'View Credentials' },
    verifyCredential: { es: 'Verificar credencial', en: 'Verify credential' },
    copyEmail: { es: 'Copiar correo', en: 'Copy email' },
    emailCopied: { es: 'Correo copiado', en: 'Email copied' },
    sendViaWhatsapp: { es: 'Enviar por WhatsApp', en: 'Send via WhatsApp' },
    sendViaEmail: { es: 'Enviar por Email', en: 'Send via Email' },
    problemLabel: { es: 'Contexto & Reto', en: 'Context & Challenge' },
    solutionLabel: { es: 'Arquitectura & Solución', en: 'Architecture & Solution' },
    impactLabel: { es: 'Impacto', en: 'Impact' },
    keyProjectsLabel: { es: 'Proyectos clave', en: 'Key projects' },
    presentLabel: { es: 'Actualidad', en: 'Present' },
    coreBadgeLabel: { es: 'Core Diferenciador', en: 'Core Differentiator' },
    complementaryLabel: { es: 'Formación & Reconocimientos Adicionales', en: 'Additional Training & Recognition' },
    languagesLabel: { es: 'Idiomas', en: 'Languages' },
    form: {
      name: { es: 'Nombre', en: 'Name' },
      subject: { es: 'Asunto / Rol / Proyecto', en: 'Subject / Role / Project' },
      message: { es: 'Mensaje', en: 'Message' },
      namePlaceholder: { es: 'Tu nombre o empresa', en: 'Your name or company' },
      subjectPlaceholder: { es: 'Ej. Senior .NET & Azure Architect', en: 'e.g. Senior .NET & Azure Architect' },
      messagePlaceholder: {
        es: 'Cuéntame brevemente sobre el reto técnico, arquitectura o posición...',
        en: 'Share a brief overview of the technical challenge, architecture, or role...',
      },
    },
    footerNote: {
      es: 'Diseñado y desarrollado con enfoque en arquitectura limpia, rendimiento y claridad técnica.',
      en: 'Engineered with a focus on clean architecture, performance, and technical clarity.',
    },
  },
};
