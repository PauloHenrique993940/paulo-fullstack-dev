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
  ChevronLeft,
  ChevronRight,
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
import { profile, timeline, courses, skills, deliveries } from "@/data/profile";
import { goTo } from "@/components/Nav";
import { Tilt } from "@/components/Tilt";
import pauloAvatar from "@/assets/paulo-avatar-editorial.png";
import pauloSplitAvatar from "@/assets/paulo-avatar-split.png";
import pauloPhoto from "@/assets/minhaFotoClara.jpg";

type Project = (typeof projects)[number];

const EMAIL = "paulohenriqueferreirafranca2@gmail.com";
const WHATSAPP = "557193411990";
const ease = [0.22, 1, 0.36, 1] as const;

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

function Lines({ children, delay = 0 }: { children: string[]; delay?: number }) {
  return (
    <>
      {children.map((line, i) => (
        <span className="mask" key={line}>
          <motion.span
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, ease, delay: delay + i * 0.12 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </>
  );
}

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
  const featured = projects.slice(0, 3);
  const heroSkills = technologies.filter(({ name }) => ["Figma", "React", "TypeScript", "JavaScript", "HTML & CSS", "Next.js"].includes(name));
  return (
    <section className="hero portfolio-hero" id="inicio" aria-labelledby="hero-title">
      <div className="portfolio-cover">
        <div className="cover-caption"><span>UI/UX DESIGN &#183; FRONT-END</span><span>PORTF&#211;LIO &#183; 2026</span></div>
        <h1 id="hero-title">PORTF&#211;LIO<span className="cover-avatar"><img src={pauloAvatar} alt="Avatar ilustrado de Paulo Henrique" /></span></h1>
        <div className="cover-symbols" aria-hidden="true">&#10035; &#10022; &#10047;</div>
      </div>
      <div className="profile-sheet container" id="sobre">
        <figure className="profile-photo-card"><img src={pauloPhoto} alt="Retrato pessoal de Paulo Henrique" /><figcaption>PAULO HENRIQUE &#183; UI/UX &amp; FRONT-END</figcaption></figure>
        <div className="profile-copy">
          <span className="kicker">OL&#193;, EU SOU PAULO</span>
          <h2>Conecto design e tecnologia para criar <em>interfaces que fazem sentido.</em></h2>
          <p>Transformo fluxos e prot&#243;tipos no Figma em interfaces responsivas com HTML sem&#226;ntico, CSS3 (Flexbox e Grid), JavaScript e React. Integro APIs REST e priorizo acessibilidade, feedback claro e usabilidade em diferentes telas.</p>
          <button type="button" className="btn btn-solid" onClick={() => goTo("projetos")}>Conhe&#231;a meus projetos <ArrowRight size={16} /></button>
        </div>
        <aside className="profile-aside">
          <h3>TECNOLOGIAS</h3>
          <ul className="hero-skills">{heroSkills.map(({ name, Icon }) => <li key={name} title={name}><Icon aria-hidden="true" /><span>{name}</span></li>)}</ul>
          <h3>EXPERI&#202;NCIA</h3>
          <p><strong>2020 &#8212; atual</strong><br />Opera&#231;&#245;es e gest&#227;o patrimonial</p>
          <p><strong>Forma&#231;&#227;o</strong><br />An&#225;lise e Desenvolvimento de Sistemas</p>
        </aside>
      </div>
      <div className="portfolio-marquee" aria-hidden="true"><span>DESIGN &#183; CODIGO &#183; EXPERIENCIA &#10035; DESIGN &#183; CODIGO &#183; EXPERIENCIA &#10035;</span><img className="rotating-avatar" src={pauloSplitAvatar} alt="" /></div>
      <div className="hero-projects container">
        <h2>PROJETOS EM DESTAQUE</h2>
        <div className="hero-polaroids">{featured.map((project, index) => <button type="button" className={`hero-polaroid polaroid-${index + 1}`} key={project.title} onClick={() => goTo("projetos")}><img src={project.img} alt={`Project preview: ${project.title}`} /><span>{project.title}</span><small>{project.sub}</small></button>)}</div>
      </div>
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
        <SectionTitle index="02" kicker="Tecnologias">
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
    </section>
  );
}

function About() {
  return (
    <section className="section" id="formacao" aria-labelledby="sobre-title">
      <div className="container">
        <SectionTitle index="03" kicker="Sobre mim">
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
          <b>04</b> Contato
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

export default function Home({ ready }: { ready: boolean }) {
  return (
    <>
      <Hero />
      <Projects />
      <Stack />
      <About />
      <Contact />
    </>
  );
}
