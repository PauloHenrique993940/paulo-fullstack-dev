import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  X,
  ExternalLink,
  Flame,
  Swords,
  Sparkles,
  Rocket,
  Braces,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Handshake,
  Target,
} from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiPrisma,
  SiDocker,
  SiFigma,
  SiGithub,
  SiVercel,
  SiHtml5,
  SiSwagger,
  SiJsonwebtokens,
  SiMysql,
  SiGithubactions,
  SiRailway,
  SiRender,
} from "react-icons/si";
import { FaLinkedin as SiLinkedin } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { projects } from "@/data/projects";
import {
  profile,
  timeline,
  courses,
  skills,
  technologyDetails,
  deliveries,
} from "@/data/profile";
import { goTo } from "@/components/Nav";
import { Tilt } from "@/components/Tilt";
import pauloAvatar from "@/assets/paulo-avatar-editorial.png";

type Project = (typeof projects)[number];

const EMAIL = "paulohenriqueferreirafranca2@gmail.com";
const WHATSAPP = "557193411990";
const ease = [0.22, 1, 0.36, 1] as const;
const getProject = (title: string): Project => {
  const project = projects.find((item) => item.title === title);
  if (!project) throw new Error(`Projeto de referência não encontrado: ${title}`);
  return project;
};

const technologies = [
  { name: "Figma", Icon: SiFigma },
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "Tailwind", Icon: SiTailwindcss },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "Express", Icon: SiExpress },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "Prisma", Icon: SiPrisma },
  { name: "Docker", Icon: SiDocker },
  { name: "GitHub", Icon: SiGithub },
  { name: "Vercel", Icon: SiVercel },
  { name: "HTML & CSS", Icon: SiHtml5 },
  { name: "Swagger", Icon: SiSwagger },
  { name: "JWT", Icon: SiJsonwebtokens },
  { name: "MySQL", Icon: SiMysql },
  { name: "Actions", Icon: SiGithubactions },
  { name: "Railway", Icon: SiRailway },
  { name: "Render", Icon: SiRender },
];

const heroServices = [
  {
    id: "design",
    label: "UI/UX",
    Icon: SiFigma,
    category: "DESIGN & PROTÓTIPOS",
    title: "Design de interfaces",
    description:
      "Planejo fluxos, organizo conteúdo e prototipo telas no Figma para reduzir dúvidas antes do desenvolvimento.",
    implementation:
      "Em projetos como Vanguard, aplico hierarquia visual, navegação e chamadas claras para conduzir a experiência.",
    technologies: ["Figma", "Fluxos", "Prototipação"],
    project: getProject("Vanguard"),
  },
  {
    id: "responsive",
    label: "Sites responsivos",
    Icon: SiReact,
    category: "FRONT-END",
    title: "Sites e aplicações responsivas",
    description:
      "Crio interfaces acessíveis que se adaptam a diferentes telas, com componentes reutilizáveis e estados claros.",
    implementation:
      "No playPipoca, implementei catálogo, busca, filtros, favoritos e detalhes usando React, TypeScript e Sass.",
    technologies: ["React", "TypeScript", "Sass"],
    project: getProject("playPipoca"),
  },
  {
    id: "apis",
    label: "APIs REST",
    Icon: Braces,
    category: "INTEGRAÇÃO FULL STACK",
    title: "Integração com APIs REST",
    description:
      "Conecto interface e serviços para consultar, validar e atualizar dados com respostas claras para quem usa.",
    implementation:
      "No Nexus Games, conectei o catálogo a uma API REST em Express, documentada no Swagger, para apoiar a jornada de compra.",
    technologies: ["Express", "REST", "Swagger"],
    project: getProject("Nexus Games"),
  },
];

const featuredTitles = [
  "Almoxarifado 3D",
  "Vanguard",
  "playPipoca",
  "Almoxarif",
  "Sistema de Informações APS/AFM",
  "Rastreio de Encomendas",
  "Efood",
];
const isFullstack = (tags: string[]) =>
  tags.some((t) => /fullstack|node|express|php|postgresql/i.test(t));
type Filter = "Destaques" | "Full Stack" | "Front-end" | "Todos";
const portals: { label: Filter; note: string; Icon: typeof Flame }[] = [
  { label: "Front-end", note: "Reino da interface", Icon: Sparkles },
  { label: "Full Stack", note: "Portal completo", Icon: Swords },
  { label: "Destaques", note: "Arena principal", Icon: Flame },
  { label: "Todos", note: "Todos os reinos", Icon: ArrowRight },
];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 40, rotateX: 16, transformPerspective: 1200 },
  whileInView: { opacity: 1, y: 0, rotateX: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 1, ease, delay },
});

function Img({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`img ${loaded ? "is-loaded" : ""}`}>
      <img src={src} alt={alt} loading="lazy" onLoad={() => setLoaded(true)} />
    </div>
  );
}

function SectionTitle({
  index,
  kicker,
  children,
}: {
  index: string;
  kicker: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div className="section-title" {...reveal()}>
      <span className="kicker">
        <b>{index}</b> {kicker}
      </span>
      <h2>{children}</h2>
    </motion.div>
  );
}

function Hero() {
  const [activeService, setActiveService] = useState(0);
  const service = heroServices[activeService];

  return (
    <section className="hero portfolio-hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-layout container">
        <div className="hero-copy" id="sobre">
          <span className="kicker"><span className="dot" /> UI/UX DESIGN · FRONT-END · FULL STACK</span>
          <h1 id="hero-title">
            Olá! Eu sou Paulo.<br />
            UI/UX Designer<br />
            <em>Front-end</em> &amp;<br />
            <em>Full Stack</em>
          </h1>
          <p>
            Uno fluxos e protótipos no Figma a interfaces responsivas em React, com foco em
            acessibilidade, clareza e boas experiências.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn-solid" onClick={() => goTo("projetos")}>
              Conheça meus projetos <ArrowRight size={16} />
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => goTo("contato")}>
              Vamos conversar <ArrowUpRight size={16} />
            </button>
          </div>
          <div className="hero-services-card">
            <div className="hero-services-heading">
              <div>
                <span className="kicker">O QUE EU FAÇO</span>
                <h2>Da ideia à entrega</h2>
              </div>
              <span className="hero-services-count">
                {String(activeService + 1).padStart(2, "0")} / {String(heroServices.length).padStart(2, "0")}
              </span>
            </div>
            <div className="hero-service-tabs" role="group" aria-label="Áreas de atuação">
              {heroServices.map(({ id, label, Icon }, index) => (
                <button
                  type="button"
                  key={id}
                  className={activeService === index ? "is-active" : ""}
                  aria-pressed={activeService === index}
                  onClick={() => setActiveService(index)}
                >
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                className="hero-service-panel"
                key={service.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="hero-service-copy">
                  <span className="hero-service-category">{service.category}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <p className="hero-service-implementation">{service.implementation}</p>
                  <ul>
                    {service.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  className="hero-service-preview"
                  onClick={() => goTo("projetos")}
                  aria-label={`Ver projeto ${service.project.title}`}
                >
                  <img src={service.project.img} alt="" />
                  <span className="hero-service-project-info">
                    <small>PROJETO RELACIONADO</small>
                    <strong>{service.project.title}</strong>
                    <span>{service.project.sub}</span>
                  </span>
                  <span className="hero-service-project-arrow" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="hero-art">
          <span className="hero-art-orbit" aria-hidden="true" />
          <span className="hero-art-shape hero-art-shape-blue" aria-hidden="true" />
          <span className="hero-art-shape hero-art-shape-yellow" aria-hidden="true" />
          <span className="hero-art-spark hero-art-spark-one" aria-hidden="true">✳</span>
          <span className="hero-art-spark hero-art-spark-two" aria-hidden="true">✦</span>
          <span className="hero-art-sticker" aria-hidden="true">IDEIA <b>↘</b> INTERFACE</span>
          <img src={pauloAvatar} alt="Retrato ilustrado de Paulo Henrique" />
          <span className="hero-float hero-float-top">Design com propósito</span>
          <span className="hero-float hero-float-bottom">React · TypeScript</span>
          <span className="hero-art-caption" aria-hidden="true">PH / SALVADOR · BA</span>
        </div>
      </div>
      <ul className="hero-stats container" aria-label="Resumo profissional">
        <li>
          <span className="hero-stat-ring">{projects.length}</span>
          <span><strong>Projetos</strong> no portfólio</span>
        </li>
        <li>
          <span className="hero-stat-ring">{technologies.length}</span>
          <span><strong>Tecnologias</strong> no dia a dia</span>
        </li>
        <li>
          <span className="hero-stat-ring">2020</span>
          <span><strong>Experiência</strong> profissional</span>
        </li>
      </ul>
    </section>
  );
}
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onClick={onClose}
    >
      <motion.article
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        initial={{ opacity: 0, y: 60, scale: 0.96, rotateX: 18, transformPerspective: 1400 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
        exit={{ opacity: 0, y: 40, scale: 0.98, rotateX: -8 }}
        transition={{ duration: 0.6, ease }}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Fechar">
          <X size={18} />
        </button>
        <Img src={project.img} alt={`Prévia do projeto ${project.title}`} />
        <div className="modal-body">
          <span className="kicker">
            {project.year} · {project.sub}
          </span>
          <h3 id="modal-title">{project.title}</h3>
          <dl>
            <div>
              <dt>Desafio</dt>
              <dd>{project.problem}</dd>
            </div>
            <div>
              <dt>Solução</dt>
              <dd>{project.solution}</dd>
            </div>
            <div>
              <dt>Resultado</dt>
              <dd>{project.result}</dd>
            </div>
          </dl>
          <ul className="tags">
            {project.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="hero-actions">
            {project.deploy && project.deploy !== "#" && (
              <a
                className="btn btn-solid"
                href={project.deploy}
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver online <ExternalLink size={15} />
              </a>
            )}
            {project.github && (
              <a
                className="btn btn-ghost"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiGithub size={15} /> Código
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

function ExploreCategories() {
  const categories = [
    {
      title: "Projetos",
      description: "Sites, dashboards e aplicações com atenção à UI/UX, à usabilidade e ao front-end responsivo.",
      link: "projetos",
      action: "Ver projetos",
      Icon: Rocket,
    },
    {
      title: "Tecnologias",
      description: "Ferramentas e fundamentos que uso para prototipar interfaces e implementá-las em React.",
      link: "stack",
      action: "Ver stack",
      Icon: Braces,
    },
    {
      title: "Experiência",
      description: "Formação, carreira e certificações profissionais.",
      link: "sobre",
      action: "Conhecer trajetória",
      Icon: CalendarDays,
    },
  ];

  return (
    <section className="category-section" aria-labelledby="categorias-title">
      <div className="container">
        <h2 id="categorias-title">Explore por categoria</h2>
        <div className="category-grid">
          {categories.map(({ title, description, link, action, Icon }) => (
            <article className="category-card" key={title}>
              <div className="category-icon" aria-hidden="true">
                <Icon strokeWidth={1.35} />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <button type="button" onClick={() => goTo(link)}>
                {action} <ArrowRight size={15} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [filter, setFilter] = useState<Filter>("Destaques");
  const [open, setOpen] = useState<Project | null>(null);
  const list = projects.filter((p) =>
    filter === "Destaques"
      ? featuredTitles.includes(p.title)
      : filter === "Full Stack"
        ? isFullstack(p.tags)
        : filter === "Front-end"
          ? !isFullstack(p.tags)
          : true,
  );

  return (
    <section className="section" id="projetos" aria-labelledby="projetos-title">
      <div className="container">
        <SectionTitle index="01" kicker="Projetos">
          <span id="projetos-title">
            Projetos <em>selecionados</em>
          </span>
        </SectionTitle>
        <p className="section-intro">
          Cases que apresentam o problema, as decisões de interface e a implementação: do fluxo e protótipo
          à experiência responsiva, aos estados da tela e ao consumo de APIs REST.
        </p>
        <motion.div
          className="filters"
          role="tablist"
          aria-label="Filtrar projetos"
          {...reveal(0.1)}
        >
          {portals.map(({ label, note, Icon }, index) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={filter === label}
              onClick={() => setFilter(label)}
              className={`filter-button ${filter === label ? "is-active" : ""}`}
            >
              {filter === label && <motion.span layoutId="active-filter" className="pill" />}
              <Icon size={15} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </motion.div>

        <div className="project-list">
          <div className="project-list-title">
            <small>Projetos em destaque</small>
            <h3>
              {filter} <em>·</em> {String(list.length).padStart(2, "0")}
            </h3>
          </div>
          <motion.ul className="grid" layout>
            <AnimatePresence mode="popLayout">
              {list.map((p, i) => (
                <motion.li
                  key={p.title}
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, ease, delay: Math.min(i, 5) * 0.05 }}
                >
                  <Tilt className="card-tilt" max={7}>
                    <button
                      type="button"
                      className="card"
                      onClick={() => setOpen(p)}
                      aria-label={`Abrir detalhes de ${p.title}`}
                    >
                      <Img src={p.img} alt="" />
                      <div className="card-body">
                        <span className="card-meta">
                          <Flame size={13} /> PORTAL {p.n} | {p.year}
                        </span>
                        <h3>{p.title}</h3>
                        <p>{p.problem}</p>
                        <span className="card-arrow">
                          <ArrowUpRight size={18} />
                        </span>
                      </div>
                    </button>
                  </Tilt>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </div>
      </div>
      <AnimatePresence>
        {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  );
}

function Impact() {
  const examples = [
    {
      number: "01",
      title: "Almoxarif",
      type: "FULL STACK · GESTÃO",
      description:
        "Plataforma para estoque, inventário e movimentações, com React, APIs em Node.js e Express e banco PostgreSQL.",
    },
    {
      number: "02",
      title: "Almoxarifado 3D",
      type: "THREE.JS · OPERAÇÃO",
      description:
        "Planejador interativo para testar a disposição de prateleiras e itens em um espaço 3D antes de reorganizar o ambiente real.",
    },
    {
      number: "03",
      title: "Nexus Games",
      type: "FULL STACK · API REST",
      description:
        "Loja demonstrativa com catálogo, filtros, carrinho e checkout, conectando uma interface React a serviços em Express.",
    },
  ];
  const softSkills = [
    "Comunicação clara",
    "Colaboração",
    "Organização",
    "Responsabilidade",
    "Escuta ativa",
    "Abertura a feedback",
  ];
  const hardSkills = [
    "React",
    "TypeScript",
    "JavaScript",
    "Node.js & Express",
    "APIs REST",
    "PostgreSQL",
    "Figma",
    "Jest & Cypress",
  ];

  return (
    <section className="section impact-section" id="valor" aria-labelledby="valor-title">
      <div className="container">
        <SectionTitle index="02" kicker="Minha história com tecnologia">
          <span id="valor-title">
            Da operação à TI: uma transição construída <em>na prática.</em>
          </span>
        </SectionTitle>
        <div className="impact-intro">
          <div>
            <p>
              Minha história com Tecnologia da Informação começou fora de uma equipe de
              desenvolvimento. Desde 2020, trabalho com operações, controle patrimonial e
              acompanhamento de equipes. Ao lidar com estoque, movimentações e processos que
              precisam funcionar todos os dias, passei a me interessar por como sistemas podem
              organizar informações e tornar o trabalho mais claro e confiável. A curiosidade virou
              um objetivo profissional.
            </p>
            <p>
              Para fazer essa transição com base sólida, concluí Análise e Desenvolvimento de
              Sistemas em 2024 e levei os estudos para a prática. Crio projetos do fluxo e protótipo
              no Figma até a interface e as APIs. No Almoxarif, conectei minha vivência em operações
              a uma plataforma de gestão; no Almoxarifado 3D, explorei o planejamento visual de
              espaços; e, no Nexus Games, integrei uma loja demonstrativa a serviços full stack.
            </p>
            <p>
              Busco minha primeira oportunidade profissional em TI. Embora ainda não tenha atuado
              formalmente em uma equipe de desenvolvimento, trago experiência de trabalho,
              responsabilidade, organização e colaboração. Quero somar com comunicação clara,
              escuta e disposição para aprender com feedback, ajudando a transformar necessidades
              reais em soluções acessíveis, confiáveis e úteis para o negócio.
            </p>
          </div>
          <aside className="impact-callout">
            <Target size={24} aria-hidden="true" />
            <h3>Tecnologia conectada à realidade</h3>
            <p>
              Conhecer a rotina de estoque me ajuda a projetar ferramentas pensando no fluxo de
              trabalho, nas pessoas e no resultado — não só na tela.
            </p>
          </aside>
        </div>

        <div className="impact-projects">
          <div className="impact-subtitle">
            <span className="kicker">PROJETOS QUE COMPROVAM NA PRÁTICA</span>
            <p>Ideias que tirei do papel para resolver problemas e exercitar produto de ponta a ponta.</p>
          </div>
          <div className="impact-project-grid">
            {examples.map((example) => (
              <motion.article className="impact-project" key={example.title} {...reveal()}>
                <span className="impact-project-number">{example.number}</span>
                <span className="impact-project-type">{example.type}</span>
                <h3>{example.title}</h3>
                <p>{example.description}</p>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="impact-skills">
          <article className="impact-skill-card">
            <span className="impact-skill-icon"><Handshake aria-hidden="true" /></span>
            <div>
              <span className="kicker">SOFT SKILLS</span>
              <h3>Como trabalho com pessoas</h3>
              <p>Competências desenvolvidas na rotina profissional e que levo para cada colaboração.</p>
              <ul className="impact-tags">
                {softSkills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          </article>
          <article className="impact-skill-card">
            <span className="impact-skill-icon"><Braces aria-hidden="true" /></span>
            <div>
              <span className="kicker">HARD SKILLS</span>
              <h3>Como transformo ideias em produto</h3>
              <p>Ferramentas e fundamentos aplicados nos meus projetos de interface e full stack.</p>
              <ul className="impact-tags">
                {hardSkills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Stack() {
  const trackRef = useRef<HTMLDivElement>(null);
  const descriptions = [
    "Figma, React, HTML semântico e CSS3 para interfaces responsivas, acessíveis e reutilizáveis.",
    "Servi\u00e7os, integra\u00e7\u00e3o entre sistemas e persist\u00eancia de dados.",
    "Acessibilidade, valida\u00e7\u00e3o e testes para entregar interfaces compreens\u00edveis com confian\u00e7a.",
    "Ambientes, versionamento e publica\u00e7\u00e3o de aplica\u00e7\u00f5es.",
  ];
  const iconGroups = [
    ["Figma", "React", "Next.js", "TypeScript", "JavaScript", "Tailwind", "HTML & CSS"],
    ["Node.js", "Express", "PostgreSQL", "Prisma", "MySQL", "Railway", "Render"],
    ["Swagger", "JWT", "Actions", "GitHub", "TypeScript", "React"],
    ["Docker", "GitHub", "Actions", "Vercel", "Railway", "Render"],
  ];
  const moveCarousel = (direction: number) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.querySelector<HTMLElement>(".skill-slide");
    track.scrollBy({ left: direction * ((slide?.offsetWidth ?? 320) + 20), behavior: "smooth" });
  };

  return (
    <section className="section" id="stack" aria-labelledby="stack-title">
      <div className="container">
        <SectionTitle index="03" kicker="Tecnologias">
          <span id="stack-title">
            Stack de <em>desenvolvimento</em>
          </span>
        </SectionTitle>
      </div>
      <div
        className="technology-strip"
        role="img"
        aria-label={`Tecnologias: ${technologies.map((t) => t.name).join(", ")}`}
      >
        <div className="technology-strip-track">
          {[...technologies, ...technologies].map(({ name, Icon }, i) => (
            <div className="technology-card" key={`${name}-${i}`}>
              <Icon size={38} strokeWidth={1.2} />
              <span>{name}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="container skills-carousel-wrap">
        <button className="carousel-control carousel-control-prev" type="button" aria-label="Categorias anteriores" onClick={() => moveCarousel(-1)}>
          <ChevronLeft size={19} />
        </button>
        <div className="skills-carousel" ref={trackRef} tabIndex={0} aria-label="Carrossel de tecnologias">
          {skills.map((s, i) => {
            const orbitIcons = iconGroups[i]
              .map((name) => technologies.find((technology) => technology.name === name))
              .filter((technology): technology is (typeof technologies)[number] => Boolean(technology));
            return (
            <motion.article key={s.title} className="skill skill-slide" {...reveal(i * 0.08)}>
              <div className="skill-copy">
                <span className="kicker">STACK / {String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{descriptions[i]}</p>
                <ul>
                  {s.tags.map((t) => (
                    <li key={t}><Swords size={13} /> {t}</li>
                  ))}
                </ul>
              </div>
              <div className="skill-icon-stage" role="img" aria-label={`Ícones giratórios: ${orbitIcons.map(({ name }) => name).join(", ")}`}>
                <div className="skill-icon-ring">
                  {orbitIcons.map(({ name, Icon }, iconIndex) => (
                    <div
                      className="skill-orbit-icon"
                      key={name}
                      style={{ transform: `translate(-50%, -50%) rotateY(${(iconIndex * 360) / orbitIcons.length}deg) translateZ(var(--orbit-radius))` }}
                    >
                      <Icon size={31} aria-hidden="true" />
                      <span>{name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          );})}
        </div>
        <button className="carousel-control carousel-control-next" type="button" aria-label="Próximas categorias" onClick={() => moveCarousel(1)}>
          <ChevronRight size={19} />
        </button>
      </div>
      <TechnologyGuide />
    </section>
  );
}

function TechnologyGuide() {
  return (
    <section className="technology-guide" aria-labelledby="technology-guide-title">
      <div className="container">
        <div className="technology-guide-heading">
          <span className="kicker">NA PRÁTICA</span>
          <h3 id="technology-guide-title">O que cada tecnologia faz — e como eu a aplico</h3>
          <p>
            Abra cada item para ver sua função e exemplos dos projetos. Quando ainda não há um case
            publicado, deixo isso claro.
          </p>
        </div>
        <div className="technology-guide-grid">
          {skills.map((group, groupIndex) => (
            <article className="technology-guide-group" key={group.title}>
              <span className="technology-guide-index">
                STACK / {String(groupIndex + 1).padStart(2, "0")}
              </span>
              <h4>{group.title}</h4>
              <div className="technology-detail-list">
                {group.tags.map((tag, tagIndex) => {
                  const detail = technologyDetails[tag];
                  return (
                    <details
                      className="technology-detail"
                      key={tag}
                      open={tagIndex === 0}
                    >
                      <summary>
                        <span>{tag}</span>
                        <ChevronDown size={15} aria-hidden="true" />
                      </summary>
                      <div className="technology-detail-copy">
                        <p>
                          <strong>O que faz</strong>
                          {detail.purpose}
                        </p>
                        <p>
                          <strong>Como apliquei</strong>
                          {detail.application}
                        </p>
                      </div>
                    </details>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section" id="formacao" aria-labelledby="sobre-title">
      <div className="container">
        <SectionTitle index="04" kicker="Sobre mim">
          <span id="sobre-title">
            Experiência e <em>formação</em>
          </span>
        </SectionTitle>
        <div className="about">
          <motion.div {...reveal()}>
            <p className="about-lead">{profile.summary}</p>
            <ul className="deliveries">
              {deliveries.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </motion.div>
          <ol className="timeline">
            {timeline.map((t, i) => (
              <motion.li key={t.title} {...reveal(i * 0.1)}>
                <span className="kicker">{t.year}</span>
                <h3>{t.title}</h3>
                <p>{t.desc}</p>
              </motion.li>
            ))}
          </ol>
        </div>
        <motion.div className="courses" {...reveal()}>
          <h3>Cursos e certificações</h3>
          <ul>
            {courses.map((c) => (
              <li key={c.title}>
                <span>{c.year}</span>
                <strong>{c.title}</strong>
                <em>{c.institution}</em>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };
  return (
    <section className="section contact" id="contato" aria-labelledby="contato-title">
      <div className="container">
        <motion.span className="kicker" {...reveal()}>
          <b>05</b> Contato
        </motion.span>
        <motion.h2 id="contato-title" {...reveal(0.1)}>
          Vamos criar algo <em>extraordinário</em> juntos?
        </motion.h2>
        <motion.div className="contact-actions" {...reveal(0.2)}>
          <a className="btn btn-solid btn-lg" href={`mailto:${EMAIL}`}>
            <Mail size={18} /> Enviar e-mail
          </a>
          <a
            className="btn btn-whatsapp btn-lg"
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chamar Paulo no WhatsApp"
          >
            <FaWhatsapp size={20} /> WhatsApp: 71 93411-990{" "}
            <Flame size={17} className="whatsapp-flame" aria-hidden="true" />
          </a>
          <button type="button" className="btn btn-ghost btn-lg" onClick={copy}>
            {copied ? "E-mail copiado ✓" : EMAIL}
          </button>
        </motion.div>
        <motion.div className="socials" {...reveal(0.3)}>
          <a
            href="https://github.com/PauloHenrique993940"
            target="_blank"
            rel="noopener noreferrer"
          >
            <SiGithub size={18} /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/paulohenriquefranca/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <SiLinkedin size={18} /> LinkedIn
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Impact />
      <Stack />
      <About />
      <Contact />
    </>
  );
}
