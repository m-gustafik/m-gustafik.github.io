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
    <article class="card card-clickable reveal">
      ${p.image ? `<div class="card-media"><img src="${p.image}" alt="${p.title}" loading="lazy"></div>` : ""}
      <div class="card-head">
        <h3><a class="card-link" href="project.html?p=${p.slug}">${p.title}</a></h3>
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
