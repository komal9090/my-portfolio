export const email = "komaljoshi6587@gmail.com";
export const github = "https://github.com/komal9090";
export const linkedin = "https://www.linkedin.com/in/komal-joshi-9292b7310/";

export const roles = ["Full Stack Developer", "React Developer", "Flutter Developer", "SEO Specialist"];

export const sections = ["home", "about", "skills", "projects", "experience", "contact"];

export const skills = [
  { icon: "layout", title: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React JS", "Bootstrap", "Responsive Design"] },
  { icon: "server", title: "Backend", items: ["Laravel", "PHP", "Python", "C / C++", "REST APIs"] },
  { icon: "phone", title: "Mobile", items: ["Flutter", "API Integration", "Clean App UI"] },
  { icon: "search", title: "SEO & Tools", items: ["On-Page SEO", "Off-Page SEO", "Keyword Research", "Page Speed", "Git & GitHub", "VS Code"] },
];

export const projects = [
  ["Sunrise Gilts", "Finance", "Finance and investment company website with a clean, professional layout.", "https://sunrisegilts.com/"],
  ["Sunrise Stock Broking", "Finance", "Stock broking website with easy navigation on desktop and mobile.", "https://sunrisestockbroking.co.in/"],
  ["Sunrise Global Fintech", "Finance", "Fintech website with modern sections and clear calls to action.", "https://sunriseglobalfintech.com/"],
  ["Finstars Capital", "Finance", "Financial services website with a premium, responsive design.", "https://finstarscapital.com/"],
  ["The Pet At Home", "Services", "Friendly pet services website with easy contact options.", "https://www.thepetathome.com/"],
  ["Padmashri Collection", "E-commerce", "Clothing brand website with product listing and modern UI.", ""],
  ["KJ Icons", "E-commerce", "Brand website with a product showcase and elegant layout.", ""],
  ["Beauty Product Website", "E-commerce", "Store front-end with product cards and hover effects.", ""],
  ["Glass Products Website", "E-commerce", "Gallery-style showcase for glass products.", ""],
].map(([title, category, desc, live]) => ({ title, category, desc, live }));

/* Edit this list: add your company names and years here. */
export const experience = [
  { when: "Now", title: "Padmashri Collection", text: "Building a clothing brand website with product listing and a modern UI." },
  { when: "Delivered", title: "Finance & fintech websites", text: "Responsive company websites for Sunrise Gilts, Sunrise Stock Broking, Sunrise Global Fintech and Finstars Capital." },
  { when: "Delivered", title: "Services website", text: "The Pet At Home: service sections and easy contact options." },
];
