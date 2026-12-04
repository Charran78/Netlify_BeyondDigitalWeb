/*
 * ⚠️  REQUISITO — en tailwind.config.js:
 *     darkMode: 'class'
 *
 * (Opcional, evita el "flash" de tema al cargar) en public/index.html antes de React:
 * <script>
 *   (function(){
 *     const s = localStorage.getItem('theme');
 *     const d = s ? s === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
 *     document.documentElement.classList.toggle('dark', d);
 *   })();
 * </script>
 *
 * ── Para el Evaluador IA ──────────────────────────────────
 * Necesitas:
 *   1. Variable de entorno GROQ_API_KEY en Netlify (NO marcar "secreto")
 *   2. netlify/functions/evaluate-cv.js (proxy seguro a Groq)
 *   3. src/components/CVEvaluator.jsx (interfaz de usuario)
 */

import { useState, useEffect } from 'react';
import {
  Github, Linkedin, Mail, User, Home, FileText,
  Sun, Moon, ExternalLink, ArrowRight, Download,
  Sparkles, Code2, Database, Award,
} from 'lucide-react';
import CVEvaluator from './components/CVEvaluator';

/* ============================================================
 *  i18n — ES por defecto
 * ============================================================ */
const translations = {
  es: {
    nav: {
      inicio: 'Inicio',
      proyectos: 'Proyectos',
      evaluador: 'Evaluador IA',
      bio: 'Bio',
      contacto: 'Contacto',
    },
    hero: {
      badge: 'Disponible para proyectos de IA & Automatización',
      titleLead: 'Hola, soy',
      titleName: 'Pedro',
      subtitle:
        'Con experiencia práctica en LLMs, RAG y arquitecturas IA Enterprise. Apasionado por crear soluciones de IA local y herramientas prácticas. Transformando ideas en código funcional.',
      highlight: 'IA local',
      ctaPrimary: 'Ver mis proyectos',
      ctaSecondary: 'Descargar CV',
    },
    projects: { title: 'Mis Proyectos', github: 'GitHub', demo: 'Ver Demo' },
    bio: {
      title: 'Mi Historia',
      transformTitle: 'Transformación Profesional',
      transformText:
        'Técnico en sistemas con más de 18 años de experiencia, reinventándome como desarrollador especializado en IA local y soluciones prácticas.',
      stackTitle: 'Stack Tecnológico',
      certsTitle: 'Certificaciones',
      certsSubtitle: 'Certificaciones recientes',
      githubCta: 'Ver mi GitHub',
      cvCta: 'Ver mi Curriculum',
    },
    contact: {
      title: 'Contáctame',
      tagline: '¿Tienes un proyecto? No me digas que es difícil, dime que es interesante.',
      github: 'GitHub',
      linkedin: 'LinkedIn',
      email: 'Email',
      coffee: 'Invítame a un café',
    },
    footer: { location: 'Hecho en Asturias, España', rights: 'Todos los derechos reservados' },
    themeToggle: { toLight: 'Activar modo claro', toDark: 'Activar modo oscuro' },
    langToggle: 'Switch to English',
    newBadge: 'nuevo',
  },
  en: {
    nav: {
      inicio: 'Home',
      proyectos: 'Projects',
      evaluador: 'AI Evaluator',
      bio: 'About',
      contacto: 'Contact',
    },
    hero: {
      badge: 'Available for AI & Automation projects',
      titleLead: "Hi, I'm",
      titleName: 'Pedro',
      subtitle:
        'Hands-on experience with LLMs, RAG and Enterprise AI architectures. Passionate about building local AI solutions and practical tools. Turning ideas into working code.',
      highlight: 'local AI',
      ctaPrimary: 'View my projects',
      ctaSecondary: 'Download CV',
    },
    projects: { title: 'My Projects', github: 'GitHub', demo: 'Live Demo' },
    bio: {
      title: 'My Story',
      transformTitle: 'Professional Shift',
      transformText:
        'Systems technician with 18+ years of experience, reinventing myself as a developer focused on local AI and practical solutions.',
      stackTitle: 'Tech Stack',
      certsTitle: 'Certifications',
      certsSubtitle: 'Recent certifications',
      githubCta: 'View my GitHub',
      cvCta: 'View my Resume',
    },
    contact: {
      title: 'Get in touch',
      tagline: "Got a project? Don't tell me it's hard, tell me it's interesting.",
      github: 'GitHub',
      linkedin: 'LinkedIn',
      email: 'Email',
      coffee: 'Buy me a coffee',
    },
    footer: { location: 'Made in Asturias, Spain', rights: 'All rights reserved' },
    themeToggle: { toLight: 'Switch to light mode', toDark: 'Switch to dark mode' },
    langToggle: 'Cambiar a Español',
    newBadge: 'new',
  },
};

/* ============================================================
 *  Datos bilingües
 * ============================================================ */
const projectsData = [
  {
    id: 1,
    title: { es: 'DocuBox — RAG 100% Local', en: 'DocuBox — 100% Local RAG' },
    description: {
      es: 'Sistema de búsqueda semántica para documentos con IA integrada. Python, Streamlit, Ollama.',
      en: 'Semantic search system for documents with integrated AI. Python, Streamlit, Ollama.',
    },
    githubUrl: 'https://github.com/Charran78/docubox',
    technologies: ['Python', 'Streamlit', 'Ollama', 'SQLite'],
    imageUrl: 'https://raw.githubusercontent.com/Charran78/DocuBox/refs/heads/main/docbox6.gif',
  },
  {
    id: 2,
    title: {
      es: 'Automated SLM Fine-Tuning Tool Local/Remoto',
      en: 'Automated SLM Fine-Tuning Tool — Local/Remote',
    },
    description: {
      es: 'Pipeline automatizado para hacer fine-tuning (SFT + LoRA/QLoRA) de modelos de lenguaje pequeños, exportar el resultado a GGUF cuantizado y registrarlo automáticamente en Ollama.',
      en: 'Automated pipeline to fine-tune (SFT + LoRA/QLoRA) small language models, export the result to quantized GGUF, and register it automatically in Ollama.',
    },
    githubUrl: 'https://github.com/Charran78/Automated-SLM-Fine-Tuning-Tool/tree/feature/remote-training',
    technologies: ['Python', 'Ollama', 'SLMs', 'SFT + LoRA/QLoRA', 'Kaggle'],
    imageUrl: 'https://github.com/Charran78/Automated-SLM-Fine-Tuning-Tool/raw/master/images/LOGO.png',
  },
  {
    id: 3,
    title: { es: 'Curso de Fine-Tuning SLMs Local y Remoto', en: 'Fine-Tuning SLMs Course — Local & Remote' },
    description: {
      es: 'Curso interactivo en español para aprender a especializar modelos pequeños y ejecutarlos localmente con Ollama.',
      en: 'Interactive course in Spanish to learn how to specialize small models and run them locally with Ollama.',
    },
    githubUrl: 'https://github.com/Charran78/Curso-Fine-Tuning-SLMs-Local-y-Remoto',
    demoUrl: 'https://charran78.github.io/Curso-Fine-Tuning-SLMs-Local-y-Remoto/',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    imageUrl: 'https://i.postimg.cc/Z5bdr9gd/2Cartel-curso.png',
  },
  {
    id: 4,
    title: { es: 'Q/A Curator', en: 'Q/A Curator' },
    description: {
      es: 'Aplicación en React para la creación de DataSets mediante validación, para Fine Tuning de modelos personalizados.',
      en: 'React app for building DataSets through validation, for fine-tuning custom models.',
    },
    githubUrl: 'https://github.com/Charran78/QA_Curator_Dataset_ML_IA_Creator_Espanol',
    technologies: ['React', 'GeminiApi', 'Ollama'],
    imageUrl: 'https://i.postimg.cc/B63y6D9d/qademo1.gif',
  },
  {
    id: 5,
    title: { es: 'Hot Metal Flaw Detector', en: 'Hot Metal Flaw Detector' },
    description: {
      es: 'Prototipo Android de inspección visual en tiempo real. CameraX captura la imagen; OpenCV resalta regiones oscuras de alto contraste como candidatas a anomalía. APK en Releases.',
      en: 'Android prototype for real-time visual inspection. CameraX captures the frame; OpenCV highlights high-contrast dark regions as anomaly candidates. APK in Releases.',
    },
    githubUrl: 'https://github.com/Charran78/hot-metal-flaw-detector',
    demoUrl: 'https://www.youtube.com/watch?v=a2fDmRgsY1o',
    technologies: ['Kotlin', 'OpenCV', 'CameraX'],
    imageUrl:
      'https://i.ytimg.com/vi/a2fDmRgsY1o/sardefault.jpg?sqp=-oaymwEoCJUDENAFSFqQAgHyq4qpAxcIARUAAIhC2AEB4gEKCBgQAhgGOAFAAQ==&rs=AOn4CLDbbhLBrAoJthN_LNezhzeqoNsPfQ',
  },
  {
    id: 6,
    title: { es: 'Debt Tech Remover · Extensión VS Code', en: 'Debt Tech Remover · VS Code Extension' },
    description: {
      es: 'No programes con un esclavo digital, construye con un Senior Partner directamente en tu editor. Gobernanza agnóstica y blindaje arquitectónico para cualquier stack. Disponible en el Market Oficial y en VSX.',
      en: "Don't code with a digital slave — build with a Senior Partner right in your editor. Agnostic governance and architectural armor for any stack. Available on the Official Market and VSX.",
    },
    githubUrl: 'https://github.com/Charran78/Debt_Tech_Remover_VScode_extension_v0.1.0',
    technologies: ['TypeScript', 'JavaScript', 'HTML'],
    imageUrl: 'https://i.postimg.cc/DfjcXNLd/DTR11.png',
  },
];

const certifications = [
  {
    id: 1,
    title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
    issuer: 'Oracle University',
    badgeImage: 'https://i.postimg.cc/9M2SMT5K/GENAIPRO.gif',
    url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=EE5B98B0A58BBD92899A5629FD22BBFE5F3CF33415D55CCFCDEF6B9C0FF50F11',
    date: { es: 'Noviembre 2025', en: 'November 2025' },
  },
  {
    id: 2,
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle University',
    badgeImage: 'https://i.postimg.cc/0Qv3QmR3/OCI25FA.gif',
    url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=EE5B98B0A58BBD92899A5629FD22BBFE5F3CF33415D55CCFCDEF6B9C0FF50F11',
    date: { es: 'Octubre 2025', en: 'October 2025' },
  },
  {
    id: 3,
    title: 'Oracle AI Vector Search 2025 Certified Professional',
    issuer: 'Oracle University',
    // TODO: sustituir por la insignia real de AI Vector Search
    badgeImage: 'https://i.postimg.cc/0Qv3QmR3/OCI25FA.gif',
    url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=3FCB14896D74C6DB1C57CCD73F024248417724AB3489E54A2443A718D9F311B9',
    date: { es: 'Diciembre 2025', en: 'December 2025' },
  },
  {
    id: 4,
    title: 'AI Security & Governance',
    issuer: 'Securiti',
    badgeImage: 'https://i.postimg.cc/tRhMvfrm/securiti.png',
    url: 'https://education.securiti.ai/verification/14AB88A77-14AB888E6-13F372245',
    date: { es: 'Mayo 2026', en: 'May 2026' },
  },
  {
    id: 5,
    title: 'Foundations of Project Management',
    issuer: 'Coursera / Google',
    badgeImage: 'https://i.postimg.cc/J7b2YgTg/logo-google.png',
    url: 'https://coursera.org/share/474e2f703db814ff82d4f6211b57a938',
    date: { es: 'Octubre 2026', en: 'October 2026' },
  },
  {
    id: 6,
    title: 'Starting a Successful Project',
    issuer: 'Coursera / Google',
    badgeImage: 'https://i.postimg.cc/J7b2YgTg/logo-google.png',
    url: 'https://coursera.org/share/efae8e6a8b40fb2f103fb77b4a17f78c',
    date: { es: 'Octubre 2026', en: 'October 2026' },
  },
  {
    id: 7,
    title: 'Python Avanzado',
    issuer: 'Cursa / FreeCodeCamp',
    badgeImage: 'https://i.postimg.cc/W3VK3rLH/PYY2.gif',
    url: 'https://cursa.app/es/mi-certificado/cert0b1d5b3b1ffa8d9fd26ae6bda3b73ae6',
    date: { es: 'Septiembre 2025', en: 'September 2025' },
  },
];

const stackCategories = [
  {
    key: 'ai',
    title: { es: 'IA & LLMs', en: 'AI & LLMs' },
    icon: Sparkles,
    items: ['Python', 'Ollama', 'RAG', 'Fine-Tuning (LoRA/QLoRA)', 'LLMs / SLMs'],
  },
  {
    key: 'backend',
    title: { es: 'Backend & Datos', en: 'Backend & Data' },
    icon: Database,
    items: ['FastAPI', 'SQLite', 'Docker', 'Linux'],
  },
  {
    key: 'frontend',
    title: { es: 'Frontend & Herramientas', en: 'Frontend & Tools' },
    icon: Code2,
    items: ['React', 'Streamlit', 'TypeScript'],
  },
];

const metrics = [
  { value: '+18', label: { es: 'Años en Sistemas', en: 'Years in Systems' } },
  { value: '7', label: { es: 'Certificaciones', en: 'Certifications' } },
  { value: '100%', label: { es: 'Enfoque IA Local', en: 'Local-AI Focus' } },
];

const tabs = [
  { id: 'inicio', labelKey: 'inicio', icon: Home },
  { id: 'proyectos', labelKey: 'proyectos', icon: Github },
  { id: 'evaluador', labelKey: 'evaluador', icon: Sparkles, isNew: true },
  { id: 'bio', labelKey: 'bio', icon: User },
  { id: 'contacto', labelKey: 'contacto', icon: Mail },
];

const CV_URL =
  'https://drive.google.com/file/d/1dn8fVee1fCLYbTnlSDUSqeuWWW3nKtLM/view?usp=sharing';
const PHOTO_URL = 'https://i.postimg.cc/28W0fDTw/portfolio.png';
const BANNER_URL = 'https://i.postimg.cc/k5JXpHhP/yo-banner.png';

/* ============================================================
 *  SVG BuyMeACoffee
 * ============================================================ */
const BuyMeACoffee = ({ size = 40, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="64" height="64" rx="16" fill="#FFDD00" />
    <path
      d="M19 22h26l-2.5 20.5a7.5 7.5 0 01-7.5 6.5h-6a7.5 7.5 0 01-7.5-6.5L19 22z"
      stroke="#333"
      strokeWidth="2"
      fill="#fff"
    />
    <ellipse cx="32" cy="28" rx="12" ry="4" fill="#FFDD00" stroke="#333" strokeWidth="2" />
    <path d="M25 22a7 7 0 0114 0" stroke="#333" strokeWidth="2" />
  </svg>
);

/* ============================================================
 *  Global styles — paleta cálida / editorial (mxb.dev × olaolu.dev)
 * ============================================================ */
const GlobalStyles = () => (
  <style>{`
    :root {
      --bg: #f4efe6;
      --bg-card: #ebe3d3;
      --bg-elevated: #faf6ee;
      --ink: #1f1a15;
      --ink-muted: #6b6154;
      --line: #d8cfbd;
      --accent: #b8502a;
      --accent-hover: #963f1f;
      --accent-soft: rgba(184, 80, 42, 0.09);
      --success: #4d6b3e;
      --success-soft: rgba(77, 107, 62, 0.10);
      --dot: rgba(31, 26, 21, 0.07);
    }

    .dark {
      --bg: #16120e;
      --bg-card: #1f1a15;
      --bg-elevated: #221c17;
      --ink: #eee5d6;
      --ink-muted: #978c7c;
      --line: #322a23;
      --accent: #e08a5c;
      --accent-hover: #eda376;
      --accent-soft: rgba(224, 138, 92, 0.12);
      --success: #8fae74;
      --success-soft: rgba(143, 174, 116, 0.12);
      --dot: rgba(238, 229, 214, 0.08);
    }

    html, body { background-color: var(--bg); color: var(--ink); }

    body {
      background-image: radial-gradient(circle, var(--dot) 1px, transparent 1px);
      background-size: 22px 22px;
      background-attachment: fixed;
    }

    .font-display {
      font-family: ui-serif, Georgia, 'Times New Roman', serif;
      letter-spacing: -0.02em;
    }
  `}</style>
);

/* ============================================================
 *  App
 * ============================================================ */
const App = () => {
  const [activeTab, setActiveTab] = useState('inicio');

  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    const stored = localStorage.getItem('theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'es';
    return localStorage.getItem('lang') || 'es';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('lang', lang);
  }, [lang]);

  const t = translations[lang];

  /* ---------- Render de secciones ---------- */
  const renderContent = () => {
    switch (activeTab) {
      /* ============ EVALUADOR IA ============ */
      case 'evaluador':
        return <CVEvaluator lang={lang} />;

      /* ============ PROYECTOS ============ */
      case 'proyectos':
        return (
          <div className="space-y-10">
            <div className="text-center">
              <h2 className="font-display text-4xl font-bold text-[var(--ink)] md:text-5xl">
                {t.projects.title}
              </h2>
              <div className="mx-auto mt-4 h-[3px] w-20 rounded-full bg-[var(--accent)]" />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {projectsData.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-lg"
                >
                  {project.imageUrl && (
                    <div className="relative aspect-video overflow-hidden bg-[var(--bg-card)]">
                      <img
                        src={project.imageUrl}
                        alt={project.title[lang]}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="mb-2 text-lg font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                      {project.title[lang]}
                    </h3>
                    <p className="mb-4 flex-1 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {project.description[lang]}
                    </p>

                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {project.technologies?.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--line)] bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--line)] px-3 py-1.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <Github size={15} /> {t.projects.github}
                      </a>
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
                        >
                          <ExternalLink size={15} /> {t.projects.demo}
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        );

      /* ============ BIO ============ */
      case 'bio':
        return (
          <div className="space-y-12">
            <div className="text-center">
              <h2 className="font-display text-4xl font-bold text-[var(--ink)] md:text-5xl">
                {t.bio.title}
              </h2>
              <div className="mx-auto mt-4 h-[3px] w-20 rounded-full bg-[var(--accent)]" />
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {/* Foto + resumen */}
              <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] p-6 lg:row-span-2">
                <div className="mb-6 overflow-hidden rounded-lg border border-[var(--line)]">
                  <img
                    src={PHOTO_URL}
                    alt="Pedro Mencías"
                    className="h-64 w-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>
                <h3 className="mb-2 font-display text-xl font-semibold text-[var(--ink)]">
                  {t.bio.transformTitle}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                  {t.bio.transformText}
                </p>
              </div>

              {/* Stack */}
              <div className="rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] p-6 md:col-span-2">
                <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-semibold text-[var(--ink)]">
                  <Code2 size={18} className="text-[var(--accent)]" /> {t.bio.stackTitle}
                </h3>
                <div className="space-y-4">
                  {stackCategories.map(({ key, title, icon: Icon, items }) => (
                    <div key={key}>
                      <p className="mb-2 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                        <Icon size={11} /> {title[lang]}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {items.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[var(--line)] bg-[var(--bg-card)] px-2 py-1 font-mono text-[11px] text-[var(--ink)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Métricas */}
              <div className="grid grid-cols-3 gap-4 rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] p-6 md:col-span-2">
                {metrics.map((m) => (
                  <div key={m.value} className="text-center">
                    <p className="font-display text-3xl font-extrabold text-[var(--accent)] md:text-4xl">
                      {m.value}
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-[var(--ink-muted)]">
                      {m.label[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certificaciones */}
            <div>
              <div className="mb-8 text-center">
                <h3 className="flex items-center justify-center gap-2 font-display text-2xl font-semibold text-[var(--ink)]">
                  <Award size={20} className="text-[var(--accent)]" /> {t.bio.certsTitle}
                </h3>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">{t.bio.certsSubtitle}</p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {certifications.map((cert) => (
                  <a
                    key={cert.id}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-md"
                  >
                    <div className="mb-3 flex justify-center">
                      <img
                        src={cert.badgeImage}
                        alt={cert.title}
                        loading="lazy"
                        className="h-16 w-16 object-contain transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                    <h4 className="mb-1 line-clamp-3 text-center text-[13px] font-semibold leading-snug text-[var(--ink)]">
                      {cert.title}
                    </h4>
                    <p className="text-center text-xs text-[var(--ink-muted)]">{cert.issuer}</p>
                    <p className="mt-1 text-center font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                      {cert.date[lang]}
                    </p>
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <a
                href="https://github.com/Charran78"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition-colors hover:bg-[var(--accent)]"
              >
                <Github size={18} /> {t.bio.githubCta}
              </a>
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--line)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <FileText size={18} /> {t.bio.cvCta}
              </a>
            </div>
          </div>
        );

      /* ============ CONTACTO ============ */
      case 'contacto':
        return (
          <div className="space-y-10 text-center">
            <div>
              <h2 className="font-display text-4xl font-bold text-[var(--ink)] md:text-5xl">
                {t.contact.title}
              </h2>
              <div className="mx-auto mt-4 h-[3px] w-20 rounded-full bg-[var(--accent)]" />
            </div>

            <div className="overflow-hidden rounded-xl border border-[var(--line)]">
              <img
                src={BANNER_URL}
                alt="Pedro Mencías"
                className="h-48 w-full object-cover object-left transition-transform duration-300 hover:scale-[1.02] sm:h-64 md:h-80"
              />
            </div>

            <p className="mx-auto max-w-2xl font-display text-xl italic text-[var(--ink-muted)] md:text-2xl">
              “{t.contact.tagline}”
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
              <a
                href="https://github.com/Charran78"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-md"
              >
                <Github size={30} className="text-[var(--ink)] transition-transform group-hover:scale-110" />
                <span className="text-sm font-medium text-[var(--ink)]">{t.contact.github}</span>
              </a>

              <a
                href="https://www.linkedin.com/in/pedro-menc%C3%ADas-68223336b/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-md"
              >
                <Linkedin size={30} className="text-[var(--ink)] transition-transform group-hover:scale-110" />
                <span className="text-sm font-medium text-[var(--ink)]">{t.contact.linkedin}</span>
              </a>

              <a
                href="mailto:beyond.digital.web@gmail.com"
                className="group flex flex-col items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-md"
              >
                <Mail size={30} className="text-[var(--ink)] transition-transform group-hover:scale-110" />
                <span className="text-sm font-medium text-[var(--ink)]">{t.contact.email}</span>
              </a>

              <a
                href="https://buymeacoffee.com/beyonddigiv"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-md"
              >
                <div className="transition-transform group-hover:scale-110">
                  <BuyMeACoffee size={34} />
                </div>
                <span className="text-sm font-medium text-[var(--ink)]">{t.contact.coffee}</span>
              </a>
            </div>
          </div>
        );

      /* ============ INICIO ============ */
      default:
        return (
          <div className="space-y-8 py-4 text-center md:py-8">
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] px-4 py-1.5 text-xs font-medium text-[var(--ink-muted)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--success)] opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--success)]" />
                </span>
                {t.hero.badge}
              </span>
            </div>

            <h1 className="font-display text-5xl font-bold leading-[1.05] text-[var(--ink)] md:text-7xl">
              {t.hero.titleLead}{' '}
              <span className="italic text-[var(--accent)]">{t.hero.titleName}</span>
            </h1>

            <div className="flex justify-center">
              <img
                src={PHOTO_URL}
                alt="Pedro Mencías"
                className="h-32 w-32 rounded-full border-2 border-[var(--line)] object-cover shadow-sm transition-transform duration-300 hover:scale-105 md:h-40 md:w-40"
              />
            </div>

            <p className="mx-auto max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
              {t.hero.subtitle.split(t.hero.highlight).map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && (
                    <span className="font-semibold text-[var(--accent)]">{t.hero.highlight}</span>
                  )}
                </span>
              ))}
            </p>

            <div className="flex flex-wrap justify-center gap-1.5">
              {[
                'OCI 2025 Generative AI Professional',
                'OCI 2025 AI Vector Search Professional',
                'OCI 2025 AI Foundations Associate',
              ].map((c) => (
                <span
                  key={c}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]"
                >
                  <Sparkles size={10} className="text-[var(--accent)]" /> {c}
                </span>
              ))}
            </div>

            <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
              <button
                onClick={() => setActiveTab('proyectos')}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[var(--accent-hover)] hover:shadow-md"
              >
                {t.hero.ctaPrimary} <ArrowRight size={16} />
              </button>
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--line)] px-6 py-3 text-sm font-medium text-[var(--ink)] transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Download size={16} /> {t.hero.ctaSecondary}
              </a>
            </div>

            {/* CTA secundario al evaluador IA */}
            <div className="pt-4">
              <button
                onClick={() => setActiveTab('evaluador')}
                className="inline-flex items-center gap-2 text-xs text-[var(--ink-muted)] underline decoration-dotted underline-offset-4 transition-colors hover:text-[var(--accent)]"
              >
                <Sparkles size={12} />
                {lang === 'es'
                  ? 'O deja que la IA evalúe mi CV →'
                  : 'Or let AI audit my CV →'}
              </button>
            </div>
          </div>
        );
    }
  };

  /* ---------- Layout ---------- */
  return (
    <div className="relative min-h-screen bg-[var(--bg)] font-sans text-[var(--ink)] transition-colors duration-300">
      <GlobalStyles />

      <div className="relative z-10 mx-auto max-w-5xl px-4 pb-6 pt-4">
        {/* Nav sticky en una sola fila */}
        <nav className="sticky top-4 z-50 mx-auto mb-10 flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg-elevated)] px-2 py-2 shadow-sm">
          <div className="flex flex-1 items-center gap-1 overflow-x-auto">
            {tabs.map(({ id, labelKey, icon: Icon, isNew }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`relative flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ${
                    active
                      ? 'bg-[var(--accent)] text-white shadow-sm'
                      : 'text-[var(--ink-muted)] hover:bg-[var(--bg-card)] hover:text-[var(--ink)]'
                  }`}
                >
                  <Icon size={15} />
                  {t.nav[labelKey]}
                  {isNew && (
                    <span
                      className={`ml-1 rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${
                        active
                          ? 'bg-white/20 text-white'
                          : 'bg-[var(--accent)] text-white'
                      }`}
                    >
                      {t.newBadge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Toggle idioma */}
          <button
            onClick={() => setLang((prev) => (prev === 'es' ? 'en' : 'es'))}
            aria-label={t.langToggle}
            title={t.langToggle}
            className="flex h-8 shrink-0 items-center gap-1 rounded-full border border-[var(--line)] px-2.5 font-mono text-[11px] font-semibold text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {lang === 'es' ? 'EN' : 'ES'}
          </button>

          {/* Toggle tema */}
          <button
            onClick={() => setIsDark((v) => !v)}
            aria-label={isDark ? t.themeToggle.toLight : t.themeToggle.toDark}
            title={isDark ? t.themeToggle.toLight : t.themeToggle.toDark}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--line)] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </nav>

        <main className="min-h-[500px] rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] p-6 shadow-sm transition-colors duration-300 md:p-8">
          {renderContent()}
        </main>

        <footer className="mt-16 border-t border-[var(--line)] pb-6 pt-8">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <p className="text-sm text-[var(--ink-muted)]">{t.footer.location}</p>
            <p className="mt-1 font-display text-lg text-[var(--ink)]">
              © {new Date().getFullYear()} · Pedro Mencías
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
              {t.footer.rights}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
