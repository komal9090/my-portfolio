import { useState, useEffect } from "react";
import "./App.css";

const LINKS = {
  email: "komaljoshi6587@gmail.com",
  linkedin: "https://www.linkedin.com/in/komal-joshi-9292b7310/",
  github: "https://github.com/komal9090",
  repo: "https://github.com/komal9090/my-portfolio",
  website: "https://my-portfolio-komal-joshi.vercel.app/",
};

const roles = [
  "Web Developer",
  "Frontend Engineer",
  "React Developer",
  "SEO & Digital Marketer",
];

const marquee = [
  "React JS", "Laravel", "PHP", "JavaScript",
  "HTML5", "CSS3", "Bootstrap", "Python", "SEO", "Git & GitHub",
];

const D = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";
const techIcons = [
  { name: "React", src: `${D}/react/react-original.svg` },
  { name: "JavaScript", src: `${D}/javascript/javascript-original.svg` },
  { name: "HTML5", src: `${D}/html5/html5-original.svg` },
  { name: "CSS3", src: `${D}/css3/css3-original.svg` },
  { name: "Bootstrap", src: `${D}/bootstrap/bootstrap-original.svg` },
  { name: "Laravel", src: `${D}/laravel/laravel-original.svg` },
  { name: "PHP", src: `${D}/php/php-original.svg` },
  { name: "Git", src: `${D}/git/git-original.svg` },
];

const skillGroups = [
  {
    title: "Front-End Core",
    text: "The foundation of every clean, fast and responsive website.",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "Responsive Design", "Flexbox & Grid", "Cross-Browser Support"],
  },
  {
    title: "Frameworks & Libraries",
    text: "Modern tools to build fast web apps.",
    items: ["React JS", "Bootstrap", "REST API Integration", "Axios / Fetch"],
  },
  {
    title: "Back-End & CMS",
    text: "Dynamic and data-driven websites.",
    items: ["Laravel", "PHP", "Python", "C / C++"],
  },
  {
    title: "Tools & Workflow",
    text: "Clean code, version control and smooth deployment.",
    items: ["Git & GitHub", "VS Code", "NPM", "Chrome DevTools", "Vercel / Netlify", "Figma to Code"],
  },
  {
    title: "Marketing & SEO",
    text: "I build websites that also get found on Google.",
    items: ["On-Page SEO", "Off-Page SEO", "Digital Marketing", "Page Speed Optimization"],
  },
];

const promise = [
  {
    title: "Clear communication",
    text: "You always know what I am working on. No confusion, no surprises.",
  },
  {
    title: "Clean and fast code",
    text: "Websites that load quickly, look right on every screen and are easy to maintain.",
  },
  {
    title: "On-time delivery",
    text: "I plan the work step by step and deliver when I say I will.",
  },
];

const services = [
  {
    title: "Website Development",
    text: "Fast, responsive and SEO-friendly websites for businesses, brands and personal portfolios.",
    points: ["Business websites", "Landing pages", "E-commerce front-ends"],
  },
  {
    title: "Back-End Development",
    text: "Dynamic, data-driven websites built with Laravel and PHP.",
    points: ["Laravel & PHP apps", "API integration", "Admin panels"],
  },
  {
    title: "SEO & Digital Marketing",
    text: "On-page and off-page SEO to help your website rank on Google and bring in customers.",
    points: ["Keyword research", "On-page & off-page SEO", "Speed optimization"],
  },
];

const projects = [
  {
    title: "Sunrise Gilts",
    category: "Finance",
    desc: "Finance and investment company website with a clean, responsive and professional layout.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://sunrisegilts.com/",
  },
  {
    title: "Sunrise Stock Broking",
    category: "Finance",
    desc: "Stock broking company website designed for easy navigation on desktop and mobile.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://sunrisestockbroking.co.in/",
  },
  {
    title: "Sunrise Global Fintech",
    category: "Finance",
    desc: "Fintech company website with modern sections, clear call-to-actions and fast loading.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://sunriseglobalfintech.com/",
  },
  {
    title: "Finstars Capital",
    category: "Finance",
    desc: "Capital and financial services website with a premium look and responsive design.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://finstarscapital.com/",
  },
  {
    title: "The Pet At Home",
    category: "Services",
    desc: "Pet services website with friendly design, service sections and easy contact options.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://www.thepetathome.com/",
  },
  {
    title: "Padmashri Collection",
    category: "E-commerce",
    desc: "Clothing brand website with product listing and modern UI.",
    tech: ["React JS", "CSS"],
    live: "",
  },
  {
    title: "KJ Icons",
    category: "E-commerce",
    desc: "Brand website with elegant design, product showcase and responsive layout.",
    tech: ["React JS", "CSS"],
    live: "",
  },
  {
    title: "Beauty Product Website",
    category: "E-commerce",
    desc: "Beauty products store front-end with product cards, hover effects and mobile-first design.",
    tech: ["React JS", "CSS"],
    live: "",
  },
  {
    title: "Glass Products Website",
    category: "E-commerce",
    desc: "Glass products showcase website with clean gallery style layout and smooth sections.",
    tech: ["React JS", "CSS"],
    live: "",
  },
];

const filters = ["All", "Finance", "E-commerce", "Services"];

/* typing effect */
function useTyping(words) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[i];
    let delay = del ? 40 : 90;
    if (!del && text === word) delay = 1500;

    const t = setTimeout(() => {
      if (!del && text === word) {
        setDel(true);
        return;
      }
      if (del && text === "") {
        setDel(false);
        setI((i + 1) % words.length);
        return;
      }
      setText(
        del ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)
      );
    }, delay);

    return () => clearTimeout(t);
  }, [text, del, i, words]);

  return text;
}

/* stagger delay for animations */
const d = (i) => ({ "--d": `${i * 0.1}s` });

/* 3D tilt + spotlight that follows the mouse */
const tilt = (max = 8) => ({
  onMouseMove: (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(px - 0.5) * max * 2}deg`);
    el.style.setProperty("--rx", `${(0.5 - py) * max * 2}deg`);
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  },
  onMouseLeave: (e) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  },
});

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const typed = useTyping(roles);

  /* intro loader */
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1300);
    return () => clearTimeout(t);
  }, []);

  /* fade / slide-up animation on scroll (re-runs when filter changes) */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("show");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document
      .querySelectorAll(".reveal:not(.show)")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [filter]);

  /* scroll progress bar */
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visibleProjects =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  const totalSkills = skillGroups.reduce((n, g) => n + g.items.length, 0);

  const sendMail = (e) => {
    e.preventDefault();
    const f = e.target;
    const subject = encodeURIComponent(`Portfolio message from ${f.name.value}`);
    const body = encodeURIComponent(
      `Name: ${f.name.value}\nEmail: ${f.email.value}\n\n${f.message.value}`
    );
    window.location.href = `mailto:${LINKS.email}?subject=${subject}&body=${body}`;
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* intro loader */}
      <div className={loading ? "loader" : "loader hide"}>
        <span className="loader-kj">KJ</span>
        <span className="loader-bar"></span>
      </div>

      <div className="progress" style={{ width: `${progress}%` }}></div>

      {/* ================= NAVBAR ================= */}
      <header className="navbar">
        <a href="#home" className="logo">
          <span className="mono">KJ</span>
          <span className="logo-text">
            Komal<span>.</span>
          </span>
        </a>

        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <a href="#contact" className="nav-cta">Hire Me</a>
        <button
          className={menuOpen ? "menu-btn active" : "menu-btn"}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      {/* ================= HERO ================= */}
      <section id="home" className="hero">
        <div className="orb orb1"></div>
        <div className="orb orb2"></div>

        <div className="hero-left">
          <span className="badge rise" style={d(0)}>
            <i className="dot"></i> Open to work
          </span>

          <p className="hello rise" style={d(1)}>Namaste, I'm</p>

          <h1 className="rise" style={d(2)}>
            Komal <span className="grad">Joshi</span>
          </h1>

          <h2 className="typing rise" style={d(3)}>
            {typed}
            <b className="cursor">|</b>
          </h2>

          <p className="hero-text rise" style={d(4)}>
            I build fast, good-looking websites that feel smooth to use, and I
            make sure people can find them on Google with SEO.
          </p>

          <div className="btns rise" style={d(5)}>
            <a href="#projects" className="btn gold">View My Work</a>
            <a href="#contact" className="btn outline">Let's Talk</a>
          </div>

          <div className="socials rise" style={d(6)}>
            <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${LINKS.email}`}>Email</a>
          </div>
        </div>

        <div className="hero-right rise" style={d(3)}>
          <div className="stage" {...tilt(8)}>
            <div className="tilt-card code-card">
              <div className="code-bar">
                <i className="c-dot red"></i>
                <i className="c-dot yellow"></i>
                <i className="c-dot green"></i>
                <span className="code-file">komal.js</span>
              </div>

              <div className="code-body">
                <div className="ln"><b>1</b><span><em className="k">const</em> <em className="v">developer</em> <em className="p">= {"{"}</em></span></div>
                <div className="ln"><b>2</b><span>&nbsp;&nbsp;name<em className="p">:</em> <em className="s">"Komal Joshi"</em><em className="p">,</em></span></div>
                <div className="ln"><b>3</b><span>&nbsp;&nbsp;role<em className="p">:</em> <em className="s">"Web Developer"</em><em className="p">,</em></span></div>
                <div className="ln"><b>4</b><span>&nbsp;&nbsp;location<em className="p">:</em> <em className="s">"Gujarat, India"</em><em className="p">,</em></span></div>
                <div className="ln"><b>5</b><span>&nbsp;&nbsp;skills<em className="p">: [</em><em className="s">"React"</em><em className="p">,</em> <em className="s">"Laravel"</em><em className="p">,</em> <em className="s">"PHP"</em><em className="p">,</em> <em className="s">"SEO"</em><em className="p">],</em></span></div>
                <div className="ln"><b>6</b><span>&nbsp;&nbsp;openToWork<em className="p">:</em> <em className="b">true</em><em className="p">,</em></span></div>
                <div className="ln"><b>7</b><span><em className="p">{"};"}</em></span></div>
                <div className="ln"><b>8</b><span></span></div>
                <div className="ln"><b>9</b><span><em className="c">// let's build something great</em></span></div>
                <div className="ln"><b>10</b><span><em className="v">developer</em><em className="p">.</em><em className="f">buildWebsite</em><em className="p">();</em><b className="cursor">|</b></span></div>
              </div>

              <div className="tech-row">
                {techIcons.map((t) => (
                  <span className="tech-icon" key={t.name} title={t.name}>
                    <img src={t.src} alt={t.name} loading="lazy" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MARQUEE ================= */}
      <div className="marquee">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </div>
      </div>

      {/* ================= ABOUT ================= */}
      <section id="about" className="section">
        <div className="about-grid">
          <div className="about-left reveal">
            <span className="label">About me</span>
            <h2 className="title left">
              I turn ideas into <span>websites people enjoy</span> using
            </h2>
            <p>
              Hi, I am Komal, a web developer from Gujarat, India. I love clean
              layouts, smooth animations and code that is easy to maintain. I
              work with React, Laravel and PHP, and since I also know SEO and
              digital marketing, I can build your website and help it get found
              on Google.
            </p>
            <p>
              Whether it is a company website, an online store or a small
              business that wants to be seen online, I like to understand your
              idea first and then build it step by step, with clear
              communication all the way.
            </p>

            <p className="signature">Komal Joshi</p>

            <div className="now">
              <i className="dot"></i>
              Currently working on Padmashri Collection
            </div>
          </div>

          <div className="about-right">
            {[
              [`${projects.length}+`, "Projects Built"],
              [`${totalSkills}+`, "Skills & Tools"],
              ["100%", "Responsive Design"],
              ["SEO", "Ready Websites"],
            ].map(([num, label], i) => (
              <div
                key={label}
                className="stat-card tilt spot reveal"
                style={d(i)}
                {...tilt(10)}
              >
                <h3>{num}</h3>
                <p>{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="promise">
          <div className="promise-head reveal">
            <span className="label">How I work</span>
          </div>
          <div className="promise-grid">
            {promise.map((p, i) => (
              <div
                key={p.title}
                className="promise-card tilt spot reveal"
                style={d(i)}
                {...tilt(8)}
              >
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section id="skills" className="section dark">
        <div className="head reveal">
          <span className="label">Skills</span>
          <h2 className="title">
            My <span>Skills</span>
          </h2>
          <p className="sub">Tools and technologies I use to build products</p>
        </div>

        <div className="bento">
          {skillGroups.map((g, i) => (
            <div
              key={g.title}
              className={`skill-box tilt spot reveal s${i + 1}`}
              style={d(i)}
              {...tilt(6)}
            >
              <h3>{g.title}</h3>
              <p>{g.text}</p>
              <div className="chips">
                {g.items.map((s) => (
                  <span key={s} className="chip">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section id="projects" className="section">
        <div className="head reveal">
          <span className="label">Projects</span>
          <h2 className="title">
            My <span>Projects</span>
          </h2>
          <p className="sub">Websites I have designed and built</p>
        </div>

        <div className="filters">
          {filters.map((f) => (
            <button
              key={f}
              className={filter === f ? "filter active" : "filter"}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="cards">
          {visibleProjects.map((p, i) => {
            const Shot = p.live ? "a" : "div";
            const shotProps = p.live
              ? { href: p.live, target: "_blank", rel: "noreferrer" }
              : {};
            return (
              <article
                key={p.title}
                className="card tilt spot reveal"
                style={d(i % 3)}
                {...tilt(7)}
              >
                <Shot className="shot" {...shotProps}>
                  <div className="shot-fallback">
                    <span className="fb-title">{p.title}</span>
                    {p.live && (
                      <span className="fb-url">
                        {p.live
                          .replace(/^https?:\/\/(www\.)?/, "")
                          .replace(/\/$/, "")}
                      </span>
                    )}
                  </div>

                  <span className="card-tag">{p.category}</span>
                  <div className="overlay">
                    <span>{p.live ? "Visit Website" : "Coming Soon"}</span>
                  </div>
                </Shot>

                <div className="card-body">
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="tech">
                    {p.tech.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>

                  {p.live ? (
                    <a
                      className="visit"
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visit Website
                    </a>
                  ) : (
                    <span className="soon">Coming Soon</span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section id="services" className="section dark">
        <div className="head reveal">
          <span className="label">Services</span>
          <h2 className="title">
            What I <span>Offer</span>
          </h2>
          <p className="sub">Everything you need to launch and grow online</p>
        </div>

        <div className="services">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="service-card tilt spot reveal"
              style={d(i)}
              {...tilt(7)}
            >
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul>
                {s.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="section">
        <div className="cta reveal">
          <span className="label">Contact</span>
          <h2>
            Say <span>Namaste</span>, let's build something great together
          </h2>
          <p>
            Have a project or a job opportunity? Send me a message and I will
            reply soon.
          </p>
          <a href={`mailto:${LINKS.email}`} className="btn gold">
            {LINKS.email}
          </a>
        </div>

        <div className="contact-wrap">
          <div className="contact-info reveal">
            <a href={`mailto:${LINKS.email}`}>
              <small>Email</small>
              {LINKS.email}
            </a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer">
              <small>LinkedIn</small>
              Komal Joshi
            </a>
            <a href={LINKS.website} target="_blank" rel="noreferrer">
              <small>Website</small>
              Komal Joshi Portfolio
            </a>
            <a href={LINKS.repo} target="_blank" rel="noreferrer">
              <small>Source Code</small>
              my-portfolio
            </a>
          </div>

          <form className="contact-form reveal" style={d(2)} onSubmit={sendMail}>
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="email" name="email" placeholder="Your Email" required />
            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              required
            />
            <button type="submit" className="btn gold">Send Message</button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <span>Made with care in Gujarat, India · © 2026 Komal Joshi</span>
        <div>
          <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </footer>
    </>
  );
}

export default App;