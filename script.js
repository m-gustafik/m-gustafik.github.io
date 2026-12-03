/* ---------- Placeholder cards ----------
   Each list is topped up to 5 cards with "coming soon" placeholders.
   When you add a real one, a placeholder disappears automatically. */
const MIN_CARDS = 5;
function placeholders(count, texts) {
  return Array.from({ length: count }, (_, i) => {
    // first text only on the first card; the rest repeat the others
    const t = i === 0 || texts.length === 1 ? texts[0] : texts[1 + (i - 1) % (texts.length - 1)];
    return `
    <article class="card card-placeholder${t.image ? " invite" : ""}" aria-hidden="${i > 0}">
      ${t.image
        ? `<div class="card-media ph-media ph-img"><img src="${t.image}" alt="" loading="lazy"></div>`
        : `<div class="card-media ph-media"><span>${t.tag}</span></div>`}
      <h3>${t.title}</h3>
      <p>${t.text}</p>
      ${t.link ? `<div class="card-links"><a href="${t.link.href}">${t.link.label}</a></div>` : ""}
    </article>`;
  }).join("");
}

/* ---------- Render projects ---------- */
const list = document.getElementById("projectList");
list.innerHTML = projects.map(p => `
    <article class="card card-clickable reveal" data-slug="${p.slug}">
      ${p.image ? `<div class="card-media"><img src="${p.image}" alt="${p.title}" loading="lazy"></div>` : ""}
      <div class="card-head">
        <h3><a class="card-link" href="?p=${p.slug}">${p.title}</a></h3>
        ${p.status ? `<span class="status">${p.status}</span>` : ""}
      </div>
      <p>${p.description}</p>
      <div class="tags">${p.tags.map(t => `<span>#${t}</span>`).join("")}</div>
      <div class="card-links">
        ${p.link ? `<a href="${p.link}" target="_blank" rel="noopener">Live ↗</a>` : ""}
        ${p.code ? `<a href="${p.code}" target="_blank" rel="noopener">Code ↗</a>` : ""}
      </div>
    </article>`).join("") + placeholders(Math.max(0, MIN_CARDS - projects.length), [
  { tag: "// next build", title: "Next project", text: "Something new is being built right now. Check back soon." },
  { tag: "// in the works", title: "Coming soon", text: "An idea on its way to becoming real." },
  { tag: "// loading...", title: "Coming soon", text: "Still in the sketchbook, but not for long." },
  { tag: "// todo", title: "Coming soon", text: "Reserved for whatever I build next." },
]);

/* ---------- Project view ----------
   Clicking a project card grows the card into a full-screen panel
   (the picture glides into place), and closing shrinks it back. */
const view = document.getElementById("projectView");
const viewBody = document.getElementById("projectViewBody");
const homeTitle = document.title;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = "cubic-bezier(.2, .8, .2, 1)";
let current = null;   // { p, card }
let pushedState = false;
let busy = false;

function projectHTML(p) {
  const links = [
    p.link ? `<a class="btn" href="${p.link}" target="_blank" rel="noopener">Play / live ↗</a>` : "",
    p.code ? `<a class="btn btn-ghost" href="${p.code}" target="_blank" rel="noopener">Code ↗</a>` : "",
  ].join("");
  const hasAbout = p.about && p.about.length;
  return `
    <section class="project-hero">
      ${p.image ? `<div class="card-media project-media"><img src="${p.image}" alt="${p.title}"></div>` : ""}
      <div class="pv-fade">
        <p class="eyebrow">Project</p>
        <h1 id="projectViewTitle">${p.title}</h1>
        ${p.status ? `<span class="status">${p.status}</span>` : ""}
        <p class="lead project-lead">${p.description}</p>
        <div class="tags project-tags">${p.tags.map(t => `<span>#${t}</span>`).join("")}</div>
        ${links ? `<div class="actions">${links}</div>` : ""}
      </div>
    </section>
    ${hasAbout ? `
    <section class="section pv-fade">
      <h2><span class="num">01</span> About the project</h2>
      <div class="project-text">${p.about.map(t => `<p>${t}</p>`).join("")}</div>
    </section>` : ""}
    ${p.features && p.features.length ? `
    <section class="section pv-fade">
      <h2><span class="num">${hasAbout ? "02" : "01"}</span> Features</h2>
      <ul class="principles">${p.features.map(f => `<li>${f}</li>`).join("")}</ul>
    </section>` : ""}`;
}

const cardFor = slug => document.querySelector(`.card-clickable[data-slug="${slug}"]`);

// the panel's outline as a clip-path that exactly covers a rectangle on screen
function clipTo(r) {
  return `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 18px)`;
}
const FULL = "inset(0px 0px 0px 0px round 0px)";

// move/scale an element so it looks like it sits at rect "from", then animate it home
function glide(el, from, to, reverse) {
  const t = `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;
  const frames = [{ transform: t }, { transform: "none" }];
  return el.animate(reverse ? frames.reverse() : frames, { duration: 520, easing: EASE, fill: "both" });
}

function lockPage(lock) {
  const gap = innerWidth - document.documentElement.clientWidth; // scrollbar width, so nothing shifts
  document.documentElement.classList.toggle("pv-open", lock);
  document.body.style.paddingRight = lock && gap > 0 ? `${gap}px` : "";
}

function openProject(p, { push = true, animate = true } = {}) {
  if (current || busy) return;
  const card = cardFor(p.slug);
  current = { p, card };
  if (push) { history.pushState({ p: p.slug }, "", `?p=${p.slug}`); pushedState = true; }
  document.title = `${p.title} — Martin Gustafík`;

  viewBody.innerHTML = projectHTML(p);
  lockPage(true);
  view.hidden = false;
  view.scrollTop = 0;
  view.querySelector(".back-btn").focus({ preventScroll: true });
  if (card) card.classList.add("visible");

  if (reduceMotion) return;
  const fades = view.querySelectorAll(".pv-fade, .pv-bar");
  if (!animate || !card) {
    view.animate({ opacity: [0, 1] }, { duration: 300, easing: "ease-out" });
    return;
  }

  busy = true;
  const cardRect = card.getBoundingClientRect();
  const media = view.querySelector(".project-media");
  const cardMedia = card.querySelector(".card-media");
  view.animate(
    { clipPath: [clipTo(cardRect), FULL], backgroundColor: ["#161616", "#0d0d0d"] },
    { duration: 520, easing: EASE }
  ).finished.then(() => { busy = false; });
  if (media && cardMedia) glide(media, cardMedia.getBoundingClientRect(), media.getBoundingClientRect());
  fades.forEach((el, i) => el.animate(
    { opacity: [0, 1], transform: ["translateY(18px)", "none"] },
    { duration: 420, delay: 220 + i * 70, easing: EASE, fill: "backwards" }
  ));
  card.style.visibility = "hidden"; // the panel *is* the card now
}

async function closeProject() {
  if (!current || busy) return;
  busy = true;
  const { card } = current;
  const done = () => {
    view.hidden = true;
    view.getAnimations({ subtree: true }).forEach(a => a.cancel());
    viewBody.innerHTML = "";
    lockPage(false);
    if (card) { card.style.visibility = ""; card.querySelector(".card-link").focus({ preventScroll: true }); }
    document.title = homeTitle;
    current = null;
    busy = false;
  };

  if (reduceMotion) return done();
  if (!card) {
    await view.animate({ opacity: [1, 0] }, { duration: 220, easing: "ease-in", fill: "forwards" }).finished;
    return done();
  }

  // make sure the card is on screen to shrink back into (hidden behind the panel, so no visible jump)
  card.classList.add("visible");
  const r0 = card.getBoundingClientRect();
  if (r0.top < 0 || r0.bottom > innerHeight) {
    document.documentElement.style.scrollBehavior = "auto";
    card.scrollIntoView({ block: "center", inline: "nearest" });
    document.documentElement.style.scrollBehavior = "";
  }
  const cardRect = card.getBoundingClientRect();
  const media = view.querySelector(".project-media");
  const cardMedia = card.querySelector(".card-media");

  view.querySelectorAll(".pv-fade, .pv-bar").forEach(el =>
    el.animate({ opacity: [1, 0] }, { duration: 160, easing: "ease-in", fill: "forwards" }));
  if (media && cardMedia) glide(media, cardMedia.getBoundingClientRect(), media.getBoundingClientRect(), true);
  await view.animate(
    { clipPath: [FULL, clipTo(cardRect)], backgroundColor: ["#0d0d0d", "#161616"] },
    { duration: 520, easing: EASE, fill: "forwards" }
  ).finished;
  done();
}

// close = go back in history if we added an entry, so the browser back button works too
function requestClose() {
  if (!current || busy) return;
  if (pushedState) { pushedState = false; history.back(); }
  else { history.replaceState(null, "", location.pathname + "#projects"); closeProject(); }
}

list.addEventListener("click", e => {
  const card = e.target.closest(".card-clickable");
  if (!card || e.target.closest(".card-links a")) return;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // new tab etc.
  e.preventDefault();
  openProject(projects.find(p => p.slug === card.dataset.slug));
});
view.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", e => {
  e.preventDefault();
  requestClose();
}));
document.addEventListener("keydown", e => { if (e.key === "Escape" && current) requestClose(); });
addEventListener("popstate", () => {
  const slug = new URLSearchParams(location.search).get("p");
  const p = projects.find(x => x.slug === slug);
  if (current && !p) { pushedState = false; closeProject(); }
  else if (!current && p) { openProject(p, { push: false }); pushedState = false; }
});
// opened from a direct link like ?p=platform-shooter
{
  const p = projects.find(x => x.slug === new URLSearchParams(location.search).get("p"));
  if (p) openProject(p, { push: false, animate: false });
}

/* ---------- Render collaborations ---------- */
const collabList = document.getElementById("collabList");
collabList.innerHTML = collabs.map(p => `
    <article class="card reveal">
      <h3>${p.title}</h3>
      ${p.with ? `<p class="with">with ${p.with}</p>` : ""}
      <p>${p.description}</p>
      <div class="tags">${p.tags.map(t => `<span>#${t}</span>`).join("")}</div>
      <div class="card-links">
        ${p.link ? `<a href="${p.link}" target="_blank" rel="noopener">Live ↗</a>` : ""}
        ${p.code ? `<a href="${p.code}" target="_blank" rel="noopener">Code ↗</a>` : ""}
      </div>
    </article>`).join("") + placeholders(Math.max(0, MIN_CARDS - collabs.length), [
  { image: "images/invite.svg", title: "Your idea could be here", text: "Need someone to design or code it with you? Let's build it together.", link: { href: "#contact", label: "Let's collaborate →" } },
  { tag: "// open slot", title: "Open slot", text: "Room for the next team project." },
]);

/* ---------- Sideways sliders ---------- */
function updateArrows(slider) {
  const max = slider.scrollWidth - slider.clientWidth - 2;
  document.querySelectorAll(`.slide-btn[data-target="${slider.id}"]`).forEach(b => {
    b.disabled = b.dataset.dir === "-1" ? slider.scrollLeft <= 2 : slider.scrollLeft >= max;
  });
}
function slide(slider, dir) {
  const card = slider.querySelector(".card");
  const step = card ? card.offsetWidth + 20 : slider.clientWidth;
  slider.scrollBy({ left: dir * step, behavior: "smooth" });
}
document.querySelectorAll(".slider").forEach(slider => {
  slider.addEventListener("scroll", () => updateArrows(slider), { passive: true });
  slider.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { e.preventDefault(); slide(slider, 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); slide(slider, -1); }
  });
  updateArrows(slider);
});
window.addEventListener("resize", () => document.querySelectorAll(".slider").forEach(updateArrows));
document.querySelectorAll(".slide-btn").forEach(b => b.addEventListener("click", e => {
  slide(document.getElementById(b.dataset.target), Number(b.dataset.dir));
  if (e.pointerType !== "mouse" && e.detail > 0) b.blur(); // don't leave it highlighted after a tap
}));

/* ---------- Render events ---------- */
document.getElementById("eventList").innerHTML = events.map(e => `
  <article class="event">
    <span class="event-year">${e.year}</span>
    <div>
      <h3>${e.link ? `<a class="event-link" href="${e.link}" target="_blank" rel="noopener">${e.title} <span aria-hidden="true">↗</span></a>` : e.title}${e.role ? `<span class="event-role">${e.role}</span>` : ""}</h3>
      <p>${e.description}</p>
      ${e.award ? `<p class="event-award">${e.award}</p>` : ""}
    </div>
  </article>`).join("");

/* ---------- Phone menu ---------- */
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
function setMenu(open) {
  mobileMenu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuBtn.addEventListener("click", e => { e.stopPropagation(); setMenu(!mobileMenu.classList.contains("open")); });
mobileMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("click", e => { if (!mobileMenu.contains(e.target)) setMenu(false); });
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

/* ---------- Mini terminal ---------- */
const termOut = document.getElementById("termOut");
const answers = {
  whoami: "Martin — programming student @ Zochova, Bratislava.",
  skills: "html  css  javascript  python  web-design",
  status: "Building new projects... ████████░░ 80%",
  coffee: "Error 418: I'm a teapot. Try again after the next commit",
};

function runCmd(cmd) {
  const line = document.createElement("div");
  line.innerHTML = `<span class="prompt">$</span> ${cmd}<span class="out"></span>`;
  termOut.appendChild(line);
  const out = line.querySelector(".out");
  const text = answers[cmd];
  let i = 0;
  const type = setInterval(() => {
    out.textContent += text[i++];
    if (i >= text.length) clearInterval(type);
  }, 18);
  // keep only the last 3 commands so it never overflows
  while (termOut.children.length > 3) termOut.firstChild.remove();
}

document.querySelectorAll(".term-cmds button").forEach(btn =>
  btn.addEventListener("click", () => runCmd(btn.dataset.cmd))
);
runCmd("whoami");

/* ---------- Spam-safe email ---------- */
// The address is stored in pieces, so bots scanning the page can't find it.
const parts = ["gustafikm09", "gmail", "com"];
document.getElementById("emailBtn").addEventListener("click", () => {
  const email = `${parts[0]}@${parts[1]}.${parts[2]}`;
  document.getElementById("emailOut").innerHTML = `<a href="mailto:${email}">${email}</a>`;
});

/* ---------- Reveal sections on scroll ---------- */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => e.isIntersecting && e.target.classList.add("visible"));
}, { threshold: 0.15 });
document.querySelectorAll(".section, .card").forEach(el => {
  el.classList.add("reveal");
  observer.observe(el);
});

document.getElementById("year").textContent = new Date().getFullYear();
