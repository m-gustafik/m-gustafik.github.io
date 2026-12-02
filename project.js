/* Project page: shows one project from data.js, picked by ?p=<slug> in the address. */
const slug = new URLSearchParams(location.search).get("p");
const p = projects.find(x => x.slug === slug);
const page = document.getElementById("projectPage");

if (!p) {
  page.innerHTML = `
    <section class="project-missing">
      <p class="eyebrow">404</p>
      <h1>Project not found.</h1>
      <div class="actions"><a href="index.html#projects" class="btn">Back to projects</a></div>
    </section>`;
} else {
  document.title = `${p.title} — Martin Gustafík`;
  const links = [
    p.link ? `<a class="btn" href="${p.link}" target="_blank" rel="noopener">Play / live ↗</a>` : "",
    p.code ? `<a class="btn btn-ghost" href="${p.code}" target="_blank" rel="noopener">Code ↗</a>` : "",
  ].join("");

  page.innerHTML = `
    <section class="project-hero">
      ${p.image ? `<div class="card-media project-media"><img src="${p.image}" alt="${p.title}"></div>` : ""}
      <div>
        <p class="eyebrow">Project</p>
        <h1>${p.title}</h1>
        ${p.status ? `<span class="status">${p.status}</span>` : ""}
        <p class="lead project-lead">${p.description}</p>
        <div class="tags project-tags">${p.tags.map(t => `<span>#${t}</span>`).join("")}</div>
        ${links ? `<div class="actions">${links}</div>` : ""}
      </div>
    </section>

    ${p.about && p.about.length ? `
    <section class="section">
      <h2><span class="num">01</span> About the project</h2>
      <div class="project-text">${p.about.map(t => `<p>${t}</p>`).join("")}</div>
    </section>` : ""}

    ${p.features && p.features.length ? `
    <section class="section">
      <h2><span class="num">${p.about && p.about.length ? "02" : "01"}</span> Features</h2>
      <ul class="principles">${p.features.map(f => `<li>${f}</li>`).join("")}</ul>
    </section>` : ""}`;
}

document.getElementById("year").textContent = new Date().getFullYear();
