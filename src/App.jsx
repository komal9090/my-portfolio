import { useEffect, useState } from "react";
import {
  ArrowUpRight, Code2, Database, ExternalLink, GitBranch, Layout, Mail, Menu, Moon,
  Search, Send, Server, Smartphone, Sparkles, Sun, UserRound, X,
} from "lucide-react";
import Avatar from "./Avatar.jsx";
import { email, github, linkedin, roles, sections, skills, projects, experience } from "./data.js";

const icons = { layout: Layout, server: Server, phone: Smartphone, search: Search };
const filters = ["All", "Finance", "E-commerce", "Services"];
const cap = (s) => s[0].toUpperCase() + s.slice(1);

function useTyping(words) {
  const [state, setState] = useState({ w: 0, n: 0, del: false });
  const { w, n, del } = state;
  useEffect(() => {
    const full = words[w].length;
    const t = setTimeout(() => {
      if (!del && n === full) setState({ w, n, del: true });
      else if (del && n === 0) setState({ w: (w + 1) % words.length, n: 0, del: false });
      else setState({ w, n: n + (del ? -1 : 1), del });
    }, !del && n === full ? 1500 : del ? 40 : 85);
    return () => clearTimeout(t);
  }, [w, n, del, words]);
  return words[w].slice(0, n);
}

/* 3D tilt on hover */
const tilt = {
  onMouseMove: (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`);
    el.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 10}deg`);
  },
  onMouseLeave: (e) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  },
};

/* mouse parallax for the hero art */
const parallax = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
  e.currentTarget.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
};

function Head({ tag, children }) {
  return (
    <header className="head reveal">
      <span className="tag"><Sparkles size={14} /> {tag}</span>
      <h2>{children}</h2>
    </header>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState("home");
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");
  const typed = useTyping(roles);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("kj-theme", theme); } catch { /* storage blocked */ }
  }, [theme]);

  useEffect(() => {
    const spy = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("section[id]").forEach((s) => spy.observe(s));
    return () => spy.disconnect();
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver((es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("show");
          io.unobserve(e.target);
        }
      })
    );
    document.querySelectorAll(".reveal:not(.show)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [filter]);

  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const subject = encodeURIComponent(`Portfolio message from ${f.get("name")}`);
    const body = encodeURIComponent(`${f.get("message")}\n\n${f.get("name")} (${f.get("email")})`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  const shown = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <div className="shell">
      <nav className="nav">
        <a href="#home" className="brand"><span>KJ</span> Komal</a>
        <ul className={open ? "links open" : "links"}>
          {sections.map((s) => (
            <li key={s}>
              <a href={`#${s}`} className={active === s ? "on" : ""} onClick={() => setOpen(false)}>{cap(s)}</a>
            </li>
          ))}
        </ul>
        <div className="actions">
          <button className="round" aria-label="Toggle dark mode" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
            <span key={theme} className="spin">{theme === "light" ? <Moon size={18} /> : <Sun size={18} />}</span>
          </button>
          <button className="round burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <section id="home" className="hero" onMouseMove={parallax}>
        <div className="intro">
          <span className="tag rise"><i className="dot" /> Open to work</span>
          <h1 className="rise">Hi, I'm <em>Komal Joshi</em></h1>
          <p className="typed rise">{typed}<b>|</b></p>
          <p className="lead rise">I build fast, elegant websites and apps from front to back, and help people find them on Google.</p>
          <div className="row rise">
            <a className="btn solid" href="#projects">See my work <ArrowUpRight size={18} /></a>
            <a className="btn ghost" href="#contact">Say Namaste</a>
          </div>
        </div>

        <div className="art rise">
          <div className="blob layer" style={{ "--depth": 14 }} />
          <div className="layer" style={{ "--depth": 28 }}><Avatar /></div>
          {[[Code2, "React"], [Database, "Laravel"], [Smartphone, "Flutter"], [Search, "SEO"]].map(([Icon, label], i) => (
            <div key={label} className={`chip c${i} layer`} style={{ "--depth": 45 + i * 8 }}>
              <span><Icon size={16} /> {label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="about">
        <Head tag="About">Ideas turned into <em>products people enjoy</em></Head>
        <div className="about">
          <div className="card big reveal">
            <UserRound />
            <p>I'm a web and app developer from Gujarat, India. I love clean layouts, smooth motion and code that is easy to maintain. I like to understand your idea first, then build it step by step with clear communication.</p>
          </div>
          {[["9", "Projects"], ["5", "Live websites"], ["100%", "Responsive"]].map(([n, l]) => (
            <div key={l} className="card stat reveal tilt" {...tilt}><strong>{n}</strong><span>{l}</span></div>
          ))}
        </div>
      </section>

      <section id="skills">
        <Head tag="Skills">My <em>toolbox</em></Head>
        <div className="grid four">
          {skills.map((s) => {
            const Icon = icons[s.icon];
            return (
              <div key={s.title} className="card reveal tilt" {...tilt}>
                <div className="ico"><Icon /></div>
                <h3>{s.title}</h3>
                <div className="pills">{s.items.map((i) => <span key={i}>{i}</span>)}</div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="projects">
        <Head tag="Projects">Selected <em>work</em></Head>
        <div className="filters">
          {filters.map((f) => (
            <button key={f} className={f === filter ? "on" : ""} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <div className="grid three">
          {shown.map((p, i) => (
            <article key={p.title} className="card project reveal tilt" {...tilt}>
              <div className={`cover v${i % 3}`}><span>{p.title}</span></div>
              <small>{p.category}</small>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              {p.live
                ? <a href={p.live} target="_blank" rel="noreferrer">Visit website <ExternalLink size={15} /></a>
                : <span className="soon">Coming soon</span>}
            </article>
          ))}
        </div>
      </section>

      <section id="experience">
        <Head tag="Experience">What I've been <em>building</em></Head>
        <ol className="timeline">
          {experience.map((x) => (
            <li key={x.title} className="card reveal">
              <small>{x.when}</small><h3>{x.title}</h3><p>{x.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact">
        <div className="contact reveal">
          <div>
            <h2>Let's build something <em>lovely</em></h2>
            <p>Have a project or a job opportunity? Send me a message.</p>
            <a href={`mailto:${email}`}><Mail size={18} /> {email}</a>
            <a href={linkedin} target="_blank" rel="noreferrer"><UserRound size={18} /> LinkedIn</a>
            <a href={github} target="_blank" rel="noreferrer"><GitBranch size={18} /> GitHub</a>
          </div>
          <form onSubmit={send}>
            <input name="name" placeholder="Your name" aria-label="Your name" required />
            <input name="email" type="email" placeholder="Your email" aria-label="Your email" required />
            <textarea name="message" rows="5" placeholder="Your message" aria-label="Your message" required />
            <button className="btn solid">Send message <Send size={16} /></button>
          </form>
        </div>
      </section>

      <footer>© {new Date().getFullYear()} Komal Joshi · Made with care in Gujarat, India</footer>
    </div>
  );
}
