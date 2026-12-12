import { copy, links, projectsFor } from "./content.mjs";

const canonical = "https://realr4an.github.io/me/";
const ids = [
  "about",
  "expertise",
  "experience",
  "projects",
  "approach",
  "contact",
];
const escape = value =>
  value.replace(
    /[&<>"']/g,
    char =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char]
  );

export function renderPortfolio(language, base) {
  const page = copy[language];
  const german = language === "de";
  const home = german ? base + "de/" : base;
  const languageLink = german ? base : base + "de/";
  const alternate = german ? "en" : "de";
  const cvLinks = (className = "") =>
    [language, alternate]
      .map(lang => {
        const file = lang === "de" ? "cv-de.pdf" : "cv.pdf";
        const styling = className ? ` class="${className}"` : "";
        return `<a${styling} href="${base}${file}" hreflang="${lang}" download>${escape(page.cv[lang])}</a>`;
      })
      .join("");
  const title = "Duncan Scholle | Applied AI, Machine Learning & AI Systems";
  const navigation = [3, 0, 1, 2, 4, 5]
    .map(index => `<a href="#${ids[index]}">${escape(page.nav[index])}</a>`)
    .join("");
  const card = ([heading, description]) =>
    `<article class="card"><h3>${escape(heading)}</h3><p>${escape(description)}</p></article>`;
  const jobs = page.jobs
    .map(
      ([role, date, detail]) =>
        `<article class="role"><div><h3>${escape(role)}</h3><p class="date">${escape(date)}</p></div><p>${escape(detail)}</p></article>`
    )
    .join("");
  const projects = projectsFor(language)
    .map(
      ({ title, repository, stack, description }) =>
        `<article class="card project${repository ? "" : " project-featured"}">${repository ? "" : `<p class="project-type">${page.thesis}</p>`}<h3>${escape(title)}</h3><p>${escape(description)}</p><ul class="stack">${stack.split(", ").map(technology => `<li>${escape(technology)}</li>`).join("")}</ul>${
          repository
            ? `<a class="source" href="${links.github}/${repository}" aria-label="${escape(page.source + " · " + title)}">${page.source} <span aria-hidden="true">↗</span></a>`
            : ""
        }</article>`
    )
    .join("");
  const steps = page.steps
    .map(
      ([heading, description], index) =>
        `<li id="step-${index + 1}"><h3>${escape(heading)}</h3><p>${escape(description)}</p></li>`
    )
    .join("");
  const contacts = `<a href="${links.email}">${page.contact}</a><a href="${links.github}">GitHub</a><a href="${links.linkedin}">LinkedIn</a>`;
  const stages = page.stages
    .map(([step, label]) => `<li><a href="#step-${step}">${escape(label)} <span aria-hidden="true">↘</span></a></li>`)
    .join("");
  const { prefix, phrases, pause, resume } = page.typewriter;

  return `<!doctype html>
<html lang="${language}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(page.description)}">
  <title>${escape(title)}</title>
  <link rel="canonical" href="${canonical}${german ? "de/" : ""}">
  <link rel="alternate" hreflang="en" href="${canonical}">
  <link rel="alternate" hreflang="de" href="${canonical}de/">
  <link rel="alternate" hreflang="x-default" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(page.description)}">
  <meta property="og:url" content="${canonical}${german ? "de/" : ""}">
  <meta property="og:image" content="${canonical}portrait.webp">
  <link rel="icon" type="image/webp" href="${base}portrait.webp">
  <link rel="stylesheet" href="/portfolio/styles.css">
  <script type="module" src="/portfolio/typewriter.mjs"></script>
</head>
<body>
  <a class="skip" href="#main">${page.skip}</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="${home}">Duncan Scholle</a>
      <nav aria-label="${page.navigation}">${navigation}</nav>
      <a class="language" href="${languageLink}" hreflang="${alternate}" lang="${alternate}">${page.language}</a>
    </div>
  </header>
  <main id="main" tabindex="-1">
    <section class="hero">
      <div class="wrap hero-inner">
        <div class="hero-copy">
          <p class="focus">${page.focus}</p>
          <h1>Duncan Scholle</h1>
          <div class="typewriter">
            <p class="typewriter-text" aria-hidden="true">
              <span><span class="typewriter-prefix">${escape(prefix)}</span> <span class="typewriter-value">${escape(phrases[0])}</span></span>
              ${phrases.map(phrase => `<span class="typewriter-phrase">${escape(prefix)} <span>${escape(phrase)}</span></span>`).join("")}
            </p>
            <button type="button" class="typewriter-control" hidden aria-label="${escape(pause)}" data-pause="${escape(pause)}" data-resume="${escape(resume)}">
              <span aria-hidden="true">Ⅱ</span>
            </button>
          </div>
          <div class="actions">
            <a class="button primary" href="#projects">${page.cta}</a>
            ${cvLinks("button")}
          </div>
        </div>
        <img class="portrait" src="${base}portrait.webp" alt="" width="510" height="525" fetchpriority="high">
      </div>
      <ul class="wrap stages" aria-label="${page.nav[4]}">${stages}</ul>
    </section>
    <section class="section wrap" id="projects">
      <h2>${page.nav[3]}</h2><div class="grid project-grid">${projects}</div>
    </section>
    <section class="band" id="about">
      <div class="section wrap split"><h2>${page.nav[0]}</h2><p class="intro">${escape(page.about)}</p></div>
    </section>
    <section class="section wrap" id="expertise">
      <h2>${page.nav[1]}</h2><div class="grid expertise-grid">${page.expertise.map(card).join("")}</div>
    </section>
    <section class="band" id="experience">
      <div class="section wrap split"><h2>${page.nav[2]}</h2><div><div class="roles">${jobs}</div>
      <div class="research"><p>${escape(page.education)}</p><a href="${links.enbis}">${escape(page.research)}</a></div></div></div>
    </section>
    <section class="section wrap" id="approach">
      <h2>${german ? "Wie ich KI-Systeme entwickle" : "How I build AI systems"}</h2><ol class="steps">${steps}</ol>
    </section>
  </main>
  <footer class="site-footer" id="contact">
    <div class="section wrap"><h2>${page.nav[5]}</h2><div class="contacts">${contacts}${cvLinks()}</div></div>
  </footer>
</body>
</html>`;
}
