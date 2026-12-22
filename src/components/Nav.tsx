import { useEffect, useState } from "react";
import { ArrowUpRight, Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

function getSavedTheme(): Theme {
  try {
    return window.localStorage.getItem("portfolio-theme") === "dark" ? "dark" : "light";
  } catch (error) {
    console.warn("Não foi possível recuperar a preferência de tema.", error);
    return "light";
  }
}

export const sections = [
  { id: "sobre", label: "Sobre" },
  { id: "projetos", label: "Projetos" },
  { id: "valor", label: "Valor" },
  { id: "stack", label: "Stack" },
  { id: "contato", label: "Contato" },
];

export function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}

export function Nav() {
  const [active, setActive] = useState("inicio");
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<Theme>(getSavedTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#11151d" : "#ffffff");

    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch (error) {
      console.warn("Não foi possível salvar a preferência de tema.", error);
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    [...sections.map((s) => s.id), "contato"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      obs.disconnect();
    };
  }, []);

  const click = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    goTo(id);
  };

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
      <a href="#inicio" className="nav-brand" onClick={click("inicio")}>
        <span>dev.</span>/ portfolio
      </a>
      <nav aria-label="Navegação principal" className="nav-links">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={click(s.id)}
            className={active === s.id ? "is-active" : ""}
            aria-current={active === s.id ? "true" : undefined}
          >
            {s.label}
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
          aria-label={`Ativar tema ${theme === "light" ? "escuro" : "claro"}`}
          aria-pressed={theme === "dark"}
          title={`Ativar tema ${theme === "light" ? "escuro" : "claro"}`}
        >
          {theme === "light" ? <Moon size={17} aria-hidden="true" /> : <Sun size={17} aria-hidden="true" />}
        </button>
        <a href="#contato" className="nav-cta" onClick={click("contato")}>
          Contato <ArrowUpRight size={15} />
        </a>
      </div>
    </header>
  );
}
