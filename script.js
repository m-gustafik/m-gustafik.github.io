/* =========================================================
   YOUR PROJECTS — add new ones here!
   Copy one block { ... }, paste it into the list, fill it in.
   "link" = live demo, "code" = GitHub repo. Leave "" if none.
   ========================================================= */
const projects = [
  {
    title: "Platform Shooter",
    status: "In development",
    image: "images/platform-shooter.png",
    description: "A pixel-art platform shooter made in Godot 4, where your gun's recoil is your double jump.",
    more: "Shoot downward and the recoil launches you into the air. Fight through levels of enemies that hunt you, and pick a random power after each one, like ricochet, explosive or homing bullets, so every run plays differently. Spend coins in the shop on upgrades between levels.",
    tags: ["Godot 4", "GDScript", "Pixel art"],
    link: "",
    code: "",
  },
  // {
  //   title: "My First Project",
  //   image: "images/my-first-project.png",   // optional picture
  //   more: "Longer text shown after Read more.",  // optional
  //   description: "A short sentence about what it does and why you built it.",
  //   tags: ["HTML", "CSS", "JavaScript"],
  //   link: "https://m-gustafik.github.io/my-first-project",
  //   code: "https://github.com/m-gustafik/my-first-project",
  // },
];

/* =========================================================
   YOUR COLLABORATIONS — projects made with other people.
   Same idea: copy a block, paste it, fill it in.
   ========================================================= */
const collabs = [
  // {
  //   title: "Team Project",
  //   with: "Name Surname",
  //   description: "What we built together and what my part was.",
  //   tags: ["JavaScript", "Teamwork"],
  //   link: "",
  //   code: "",
  // },
];

/* =========================================================
   YOUR EVENTS — competitions, programs, workshops...
   Newest first. Copy a block, paste it, fill it in.
   ========================================================= */
const events = [
  {
    year: "2025",
    title: "FIRST LEGO League Slovakia",
    role: "Programmer & presenter",
    award: "Best Presentation award",
    description: "Programmed a LEGO Mindstorms robot to complete missions on the competition table, and delivered our team presentation to the judges, introducing our team, our approach and what drives us.",
  },
  {
    year: "2026",
    title: "ESET 4 schools",
    role: "Invited participant",
    description: "Attended the ESET 4 schools program and applied for the duel / chess master challenge.",
  },
];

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
    <article class="card reveal">
      ${p.image ? `<div class="card-media"><img src="${p.image}" alt="${p.title}" loading="lazy"></div>` : ""}
      <div class="card-head">
        <h3>${p.title}</h3>
        ${p.status ? `<span class="status">${p.status}</span>` : ""}
      </div>
      <p>${p.description}</p>
      ${p.more ? `<p class="more" hidden>${p.more}</p><button class="more-btn" aria-expanded="false">Read more</button>` : ""}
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

/* ---------- "Read more" buttons ---------- */
document.addEventListener("click", e => {
  const btn = e.target.closest(".more-btn");
  if (!btn) return;
  const more = btn.previousElementSibling;
  const open = more.hidden;
  more.hidden = !open;
  btn.textContent = open ? "Show less" : "Read more";
  btn.setAttribute("aria-expanded", open);
});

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
      <h3>${e.title}${e.role ? `<span class="event-role">${e.role}</span>` : ""}</h3>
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
