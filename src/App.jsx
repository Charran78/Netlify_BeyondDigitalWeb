// Portfolio refactorizado — UI/UX mejorado
import { useState, useEffect } from 'react';
import {
  Github, Linkedin, Mail, User, Home, FileText,
  Sun, Moon, ExternalLink, ArrowRight, Download,
  Sparkles, Code2, Cpu, Database, Award, Layers
} from 'lucide-react';

// ---------- SVG BuyMeACoffee ----------
const BuyMeACoffee = ({ size = 40, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none"
    className={className} xmlns="http://www.w3.org/2000/svg">
    <rect width="64" height="64" rx="16" fill="#FFDD00" />
    <path d="M19 22h26l-2.5 20.5a7.5 7.5 0 01-7.5 6.5h-6a7.5 7.5 0 01-7.5-6.5L19 22z"
      stroke="#333" strokeWidth="2" fill="#fff" />
    <ellipse cx="32" cy="28" rx="12" ry="4" fill="#FFDD00" stroke="#333" strokeWidth="2" />
    <path d="M25 22a7 7 0 0114 0" stroke="#333" strokeWidth="2" />
  </svg>
);

// ---------- Datos ----------
const projectsData = [
  {
    id: 1,
    title: 'DocuBox - RAG 100% Local',
    description: 'Sistema de búsqueda semántica para documentos con IA integrada. Python, Streamlit, Ollama.',
    githubUrl: 'https://github.com/Charran78/docubox',
    technologies: ['Python', 'Streamlit', 'Ollama', 'SQLite'],
    imageUrl: 'https://raw.githubusercontent.com/Charran78/DocuBox/refs/heads/main/docbox6.gif',
  },
  {
    id: 2,
    title: 'Automated SLM Fine-Tuning Tool Local/Remoto',
    description: 'Pipeline automatizado para hacer fine-tuning (SFT + LoRA/QLoRA) de modelos de lenguaje pequeños, exportar el resultado a GGUF cuantizado y registrarlo automáticamente en Ollama.',
    githubUrl: 'https://github.com/Charran78/Automated-SLM-Fine-Tuning-Tool/tree/feature/remote-training',
    technologies: ['Python', 'Ollama', 'SLMs', 'SFT + LoRA/QLoRA', 'Kaggle'],
    imageUrl: 'https://github.com/Charran78/Automated-SLM-Fine-Tuning-Tool/raw/master/images/LOGO.png',
  },
  {
    id: 3,
    title: 'Curso de Fine-Tuning SLMs Local y Remoto',
    description: 'Curso interactivo en español para aprender a especializar modelos pequeños y ejecutarlos localmente con Ollama.',
    githubUrl: 'https://github.com/Charran78/Curso-Fine-Tuning-SLMs-Local-y-Remoto',
    demoUrl: 'https://charran78.github.io/Curso-Fine-Tuning-SLMs-Local-y-Remoto/',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    imageUrl: 'https://i.postimg.cc/Z5bdr9gd/2Cartel-curso.png',
  },
  {
    id: 4,
    title: 'Q/A Curator',
    description: 'Aplicación en React para la creación de DataSets mediante validación, para Fine Tuning de Modelos personalizados.',
    githubUrl: 'https://github.com/Charran78/QA_Curator_Dataset_ML_IA_Creator_Espanol',
    technologies: ['React', 'GeminiApi', 'Ollama'],
    imageUrl: 'https://i.postimg.cc/B63y6D9d/qademo1.gif',
  },
  {
    id: 5,
    title: 'Hot Metal Flaw Detector',
    description: 'Prototipo Android de inspección visual en tiempo real. CameraX captura la imagen; OpenCV resalta regiones oscuras de alto contraste como candidatas a anomalía. APK en Releases.',
    githubUrl: 'https://github.com/Charran78/hot-metal-flaw-detector',
    demoUrl: 'https://www.youtube.com/watch?v=a2fDmRgsY1o',
    technologies: ['Kotlin', 'OpenCV', 'CameraX'],
    imageUrl: 'https://i.ytimg.com/vi/a2fDmRgsY1o/sardefault.jpg?sqp=-oaymwEoCJUDENAFSFqQAgHyq4qpAxcIARUAAIhC2AEB4gEKCBgQAhgGOAFAAQ==&rs=AOn4CLDbbhLBrAoJthN_LNezhzeqoNsPfQ',
  },
  {
    id: 6,
    title: 'Debt Tech Remover · VS Code Extension',
    description: 'No programes con un esclavo digital, construye con un Senior Partner directamente en tu editor. Gobernanza agnóstica y blindaje arquitectónico para cualquier stack. Disponible en el Market Oficial y en VSX.',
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
    date: 'November 2025',
  },
  {
    id: 2,
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    issuer: 'Oracle University',
    badgeImage: 'https://i.postimg.cc/0Qv3QmR3/OCI25FA.gif',
    url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=EE5B98B0A58BBD92899A5629FD22BBFE5F3CF33415D55CCFCDEF6B9C0FF50F11',
    date: 'October 2025',
  },
  {
    id: 3,
    title: 'Oracle AI Vector Search 2025 Certified Professional',
    issuer: 'Oracle University',
    // TODO: sustituir por la insignia real de AI Vector Search (antes repetía GENAIPRO.gif)
    badgeImage: 'https://i.postimg.cc/0Qv3QmR3/OCI25FA.gif',
    url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=3FCB14896D74C6DB1C57CCD73F024248417724AB3489E54A2443A718D9F311B9',
    date: 'December 2025',
  },
  {
    id: 4,
    title: 'AI Security & Governance',
    issuer: 'Securiti',
    badgeImage: 'https://i.postimg.cc/tRhMvfrm/securiti.png',
    url: 'https://education.securiti.ai/verification/14AB88A77-14AB888E6-13F372245',
    date: 'May 2026',
  },
  {
    id: 5,
    title: 'Foundations of Project Management',
    issuer: 'Coursera / Google',
    badgeImage: 'https://i.postimg.cc/J7b2YgTg/logo-google.png',
    url: 'https://coursera.org/share/474e2f703db814ff82d4f6211b57a938',
    date: 'October 2026',
  },
  {
    id: 6,
    title: 'Starting a Successful Project',
    issuer: 'Coursera / Google',
    badgeImage: 'https://i.postimg.cc/J7b2YgTg/logo-google.png',
    url: 'https://coursera.org/share/efae8e6a8b40fb2f103fb77b4a17f78c',
    date: 'October 2026',
  },
  {
    id: 7,
    title: 'Python Avanzado',
    issuer: 'Cursa / FreeCodeCamp',
    badgeImage: 'https://i.postimg.cc/W3VK3rLH/PYY2.gif',
    url: 'https://cursa.app/es/mi-certificado/cert0b1d5b3b1ffa8d9fd26ae6bda3b73ae6',
    date: 'September 2025',
  },
];

const stackCategories = [
  { title: 'IA & LLMs', icon: Sparkles, items: ['Python', 'Ollama', 'RAG', 'Fine-Tuning (LoRA/QLoRA)', 'LLMs / SLMs'] },
  { title: 'Backend & Datos', icon: Database, items: ['FastAPI', 'SQLite', 'Docker', 'Linux'] },
  { title: 'Frontend & Herramientas', icon: Code2, items: ['React', 'Streamlit', 'TypeScript'] },
];

const metrics = [
  { value: '+18', label: 'Años en Sistemas' },
  { value: '7', label: 'Certificaciones' },
  { value: '100%', label: 'Enfoque IA Local' },
];

const tabs = [
  { id: 'inicio', label: 'Inicio', icon: Home },
  { id: 'proyectos', label: 'Proyectos', icon: Github },
  { id: 'bio', label: 'Bio', icon: User },
  { id: 'contacto', label: 'Contacto', icon: Mail },
];

// ---------- Componente principal ----------
const App = () => {
  const [activeTab, setActiveTab] = useState('inicio');
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    const stored = localStorage.getItem('theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const renderContent = () => {
    switch (activeTab) {
      case 'proyectos':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Mis Proyectos</h2>
              <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {projectsData.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/70 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/60"
                >
                  {project.imageUrl && (
                    <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <img
                        src={project.imageUrl}
                        alt={`Imagen de ${project.title}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="mb-2 text-xl font-semibold text-slate-900 transition-colors group-hover:text-blue-500 dark:text-slate-100">
                      {project.title}
                    </h3>
                    <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {project.description}
                    </p>

                    <div className="mb-4 flex flex-wrap gap-2">
                      {project.technologies?.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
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
                        className="inline-flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600"
                      >
                        <Github size={16} /> GitHub
                      </a>
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg border border-blue-500/40 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-500/20 dark:text-blue-400"
                        >
                          <ExternalLink size={16} /> Ver Demo
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        );

      case 'bio':
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Mi Historia</h2>
              <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {/* Foto + resumen */}
              <div className="rounded-2xl border border-slate-200/80 bg-white/70 p-6 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/60 lg:row-span-2">
                <div className="mb-6 overflow-hidden rounded-xl border-2 border-blue-500 shadow-lg">
                  <img
                    src="https://i.postimg.cc/28W0fDTw/portfolio.png"
                    alt="Foto de Pedro Mencías"
                    className="h-64 w-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">🚀 Transformación Profesional</h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Técnico en sistemas con más de 18 años de experiencia, reinventándome como
                  desarrollador especializado en IA local y soluciones prácticas.
                </p>
              </div>

              {/* Stack por categorías */}
              <div className="rounded-2xl border border-slate-200/80 bg-white/70 p-6 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/60 md:col-span-2">
                <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white">
                  <Code2 size={20} /> Stack Tecnológico
                </h3>
                <div className="space-y-4">
                  {stackCategories.map(({ title, icon: Icon, items }) => (
                    <div key={title}>
                      <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        <Icon size={12} /> {title}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {items.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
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
              <div className="grid grid-cols-3 gap-4 rounded-2xl border border-slate-200/80 bg-white/70 p-6 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/60 md:col-span-2">
                {metrics.map((m) => (
                  <div key={m.label} className="text-center">
                    <p className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-3xl font-extrabold text-transparent md:text-4xl">
                      {m.value}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certificaciones */}
            <div className="pt-4">
              <div className="mb-6 text-center">
                <h3 className="flex items-center justify-center gap-2 text-2xl font-semibold text-slate-900 dark:text-white">
                  <Award size={22} /> Certificaciones
                </h3>
                <p className="text-slate-500 dark:text-slate-400">Certificaciones Recientes</p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {certifications.map((cert) => (
                  <a
                    key={cert.id}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-xl border border-slate-200/80 bg-white/70 p-4 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/60"
                  >
                    <div className="mb-3 flex justify-center">
                      <img
                        src={cert.badgeImage}
                        alt={`Badge ${cert.title}`}
                        loading="lazy"
                        className="h-20 w-20 object-contain transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                    <h4 className="mb-1 line-clamp-3 text-center text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {cert.title}
                    </h4>
                    <p className="text-center text-xs text-slate-500 dark:text-slate-400">{cert.issuer}</p>
                    <p className="mt-1 text-center text-[11px] text-slate-400 dark:text-slate-500">{cert.date}</p>
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-4">
              <a
                href="https://github.com/Charran78"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-slate-800 px-6 py-3 font-medium text-white transition-colors hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600"
              >
                <Github size={20} /> Ver mi GitHub
              </a>
              <a
                href="https://drive.google.com/file/d/1dn8fVee1fCLYbTnlSDUSqeuWWW3nKtLM/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white/60 px-6 py-3 font-medium text-slate-700 backdrop-blur-sm transition-colors hover:border-blue-400 hover:text-blue-500 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300"
              >
                <FileText size={20} /> Ver mi Curriculum
              </a>
            </div>
          </div>
        );

      case 'contacto':
        return (
          <div className="space-y-8 text-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Contáctame</h2>
              <div className="mx-auto mt-4 h-1 w-32 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
            </div>

            <div className="overflow-hidden rounded-2xl border-2 border-blue-500 shadow-lg">
              <img
                src="https://i.postimg.cc/k5JXpHhP/yo-banner.png"
                alt="Banner de Pedro Mencías"
                className="h-48 w-full object-cover object-left transition-transform duration-300 hover:scale-[1.02] sm:h-64 md:h-80"
              />
            </div>

            <p className="mx-auto max-w-2xl text-xl text-slate-600 dark:text-slate-400">
              ¿Tienes un proyecto? No me digas que es difícil, dime que es interesante
            </p>

            <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2 lg:grid-cols-4">
              <a
                href="https://github.com/Charran78"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-3 rounded-xl border border-slate-200/80 bg-white/70 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-slate-400 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-slate-600"
              >
                <Github size={36} className="text-slate-700 transition-transform group-hover:scale-110 dark:text-slate-300" />
                <span className="font-medium text-slate-700 dark:text-slate-300">GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/pedro-menc%C3%ADas-68223336b/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-3 rounded-xl border border-slate-200/80 bg-white/70 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/60"
              >
                <Linkedin size={36} className="text-blue-600 transition-transform group-hover:scale-110 dark:text-blue-400" />
                <span className="font-medium text-slate-700 dark:text-slate-300">LinkedIn</span>
              </a>

              <a
                href="mailto:beyond.digital.web@gmail.com"
                className="group flex flex-col items-center gap-3 rounded-xl border border-slate-200/80 bg-white/70 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-red-500/50 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/60"
              >
                <Mail size={36} className="text-red-500 transition-transform group-hover:scale-110 dark:text-red-400" />
                <span className="font-medium text-slate-700 dark:text-slate-300">Email</span>
              </a>

              <a
                href="https://buymeacoffee.com/beyonddigiv"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-3 rounded-xl border border-slate-200/80 bg-white/70 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-yellow-500/50 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div className="transition-transform group-hover:scale-110">
                  <BuyMeACoffee size={40} />
                </div>
                <span className="font-medium text-slate-700 dark:text-slate-300">Buy Me a Coffee</span>
              </a>
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-8 py-6 text-center">
            {/* Badge de estado */}
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                Disponible para proyectos de IA & Automatización
              </span>
            </div>

            <div>
              <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-6xl">
                Hola, soy{' '}
                <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                  Pedro
                </span>
              </h1>
              <div className="mx-auto mb-8 h-1 w-32 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
              <div className="flex justify-center">
                <img
                  src="https://i.postimg.cc/28W0fDTw/portfolio.png"
                  alt="Foto de Pedro Mencías"
                  className="h-32 w-32 rounded-full border-4 border-blue-500 object-cover shadow-lg transition-transform duration-300 hover:scale-105 md:h-40 md:w-40"
                />
              </div>
            </div>

            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-400 md:text-xl">
              Con experiencia práctica en LLMs, RAG y arquitecturas IA Enterprise.
              Apasionado por crear soluciones de{' '}
              <span className="font-semibold text-blue-500">IA local</span> y herramientas prácticas.
              Transformando ideas en código funcional.
            </p>

            {/* Pills de certificaciones (subordinadas al título) */}
            <div className="flex flex-wrap justify-center gap-2">
              {[
                'OCI 2025 Generative AI Professional',
                'OCI 2025 AI Vector Search Professional',
                'OCI 2025 AI Foundations Associate',
              ].map((c) => (
                <span
                  key={c}
                  className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 px-3 py-1 text-xs font-medium text-blue-600 dark:text-blue-400"
                >
                  <Sparkles size={12} /> {c}
                </span>
              ))}
            </div>

            {/* CTA jerarquizado */}
            <div className="flex flex-col items-center justify-center gap-3 pt-4 sm:flex-row">
              <button
                onClick={() => setActiveTab('proyectos')}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-8 py-3 font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:bg-blue-600 hover:shadow-blue-500/40"
              >
                Ver mis proyectos <ArrowRight size={18} />
              </button>
              <a
                href="https://drive.google.com/file/d/1dn8fVee1fCLYbTnlSDUSqeuWWW3nKtLM/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white/60 px-6 py-3 font-medium text-slate-700 backdrop-blur-sm transition-all duration-300 hover:border-blue-400 hover:text-blue-500 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300"
              >
                <Download size={18} /> Descargar CV
              </a>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-50 font-sans text-slate-800 transition-colors duration-500 dark:bg-slate-950 dark:text-slate-200">
      {/* Fondo decorativo: brillos radiales fijos */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-blue-500/20 blur-[120px] dark:bg-blue-500/10" />
        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-indigo-500/20 blur-[120px] dark:bg-indigo-500/10" />
        <div className="absolute left-0 top-1/2 h-[400px] w-[400px] rounded-full bg-cyan-400/20 blur-[120px] dark:bg-cyan-500/10" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 pb-6 pt-4">
        {/* Nav en una sola fila, sticky */}
        <nav className="sticky top-4 z-50 mx-auto mb-8 flex w-full items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-2 py-2 shadow-lg backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex flex-1 items-center gap-1 overflow-x-auto">
            {tabs.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    active
                      ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon size={16} />
                  {label}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => setIsDark((v) => !v)}
            aria-label={isDark ? 'Activar modo claro' : 'Activar modo oscuro'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white/60 text-slate-600 transition-colors hover:text-blue-500 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </nav>

        <main className="min-h-[500px] rounded-2xl border border-slate-200/80 bg-white/70 p-6 shadow-xl backdrop-blur-md transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900/60">
          {renderContent()}
        </main>

        <footer className="mt-16 border-t border-slate-200 pb-6 pt-8 dark:border-slate-800">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Hecho en Asturias, España
            </p>
            <p className="mt-1 text-lg text-slate-600 dark:text-slate-300">
              © - Pedro Mencías - {new Date().getFullYear()}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
