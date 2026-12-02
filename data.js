/* =========================================================
   YOUR PROJECTS — add new ones here!
   Copy one block { ... }, paste it into the list, fill it in.

   slug        = short name for the project's page address,
                 e.g. "platform-shooter" -> project.html?p=platform-shooter
   description = ONE short sentence shown on the card
   about       = longer paragraphs shown on the project's own page
   features    = bullet points shown on the project's own page
   link        = live demo, code = GitHub repo. Leave "" if none.
   ========================================================= */
const projects = [
  {
    slug: "platform-shooter",
    title: "Platform Shooter",
    status: "In development",
    image: "images/platform-shooter.png",
    description: "A pixel-art shooter where your gun's recoil is your double jump.",
    about: [
      "A pixel-art platform shooter made in Godot 4. Shoot downward and the recoil launches you into the air. Fight through levels of enemies that hunt you, and pick a random power after each one, so every run plays differently. Spend coins in the shop on upgrades between levels.",
    ],
    features: [
      "Recoil jumping: shoot down to launch yourself into the air",
      "Enemies that hunt you through every level",
      "A random power after each level: ricochet, explosive or homing bullets",
      "A shop to spend coins on upgrades between levels",
    ],
    tags: ["Godot 4", "GDScript", "Pixel art"],
    link: "",
    code: "",
  },
  // {
  //   slug: "my-first-project",
  //   title: "My First Project",
  //   status: "",                               // optional, e.g. "In development"
  //   image: "images/my-first-project.png",     // optional picture
  //   description: "One short sentence for the card.",
  //   about: ["A longer paragraph for the project's page.", "Another paragraph."],
  //   features: ["Something it does", "Something else it does"],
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
   "link" (optional) makes the title clickable.
   ========================================================= */
const events = [
  {
    year: "2025",
    title: "FIRST LEGO League Slovakia",
    link: "https://www.firstlegoleague.org/",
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
