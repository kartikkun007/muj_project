// ===== Data =====
const EVENTS = [
  {
    id: "hackx",
    title: "HackX 24hr Hackathon",
    category: "tech",
    date: "Aug 14–15, 2026",
    venue: "Innovation Lab, Block C",
    seats: 40,
    desc: "Build a working prototype in 24 hours. Teams of up to 4, any tech stack, mentors on call all night."
  },
  {
    id: "codesprint",
    title: "CodeSprint: Competitive Coding",
    category: "tech",
    date: "Aug 20, 2026",
    venue: "CS Dept. Computer Lab 2",
    seats: 80,
    desc: "Solo competitive programming contest across three rounds. Top 10 move to the campus finale."
  },
  {
    id: "robowar",
    title: "RoboWar Arena",
    category: "tech",
    date: "Sep 3, 2026",
    venue: "Mechanical Workshop Yard",
    seats: 24,
    desc: "Build-and-battle robotics event. Bring your own bot or build one in the pre-event workshop."
  },
  {
    id: "rangmanch",
    title: "Rangmanch: Theatre Night",
    category: "cultural",
    date: "Aug 22, 2026",
    venue: "Amphitheatre",
    seats: 150,
    desc: "An evening of student-written one-act plays, staged live under the open sky."
  },
  {
    id: "sur-sangam",
    title: "Sur Sangam: Music Fest",
    category: "cultural",
    date: "Sep 6, 2026",
    venue: "Main Ground Stage",
    seats: 300,
    desc: "Battle of bands, solo vocals, and a closing set from the campus fusion ensemble."
  },
  {
    id: "canvas-open",
    title: "Canvas Open: Art Exhibit",
    category: "cultural",
    date: "Aug 29, 2026",
    venue: "Design Block Gallery",
    seats: 100,
    desc: "Student paintings, installations, and digital art on display for the whole week."
  },
  {
    id: "sprint-cup",
    title: "MUJ Sprint Cup: Athletics",
    category: "sports",
    date: "Sep 10–11, 2026",
    venue: "University Athletics Track",
    seats: 200,
    desc: "Track and field meet — 100m, 400m, relay, long jump, and shot put across categories."
  },
  {
    id: "premier-league",
    title: "MUJ Premier League: Football",
    category: "sports",
    date: "Aug 17–31, 2026",
    venue: "Football Ground",
    seats: 220,
    desc: "Inter-department football league. 16 teams, group stage into knockouts."
  },
  {
    id: "court-clash",
    title: "Court Clash: Basketball 3x3",
    category: "sports",
    date: "Sep 5, 2026",
    venue: "Indoor Sports Complex",
    seats: 60,
    desc: "Fast-paced 3-on-3 basketball knockout tournament, open to all years."
  },
  {
    id: "figma-101",
    title: "Design Systems in Figma",
    category: "workshop",
    date: "Aug 12, 2026",
    venue: "Design Block, Studio 1",
    seats: 35,
    desc: "Hands-on workshop on building reusable component libraries — bring a laptop."
  },
  {
    id: "resume-lab",
    title: "Resume & LinkedIn Lab",
    category: "workshop",
    date: "Aug 19, 2026",
    venue: "Placement Cell Auditorium",
    seats: 90,
    desc: "Placement cell walks you through building a resume and profile that actually gets read."
  },
  {
    id: "voice-of-muj",
    title: "Public Speaking Bootcamp",
    category: "workshop",
    date: "Sep 2, 2026",
    venue: "Seminar Hall 3",
    seats: 50,
    desc: "A practical, low-pressure session on structuring talks and handling nerves on stage."
  }
];

const GALLERY = [
  { src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80", cat: "tech", cap: "HackX 2025 — campus innovation lab" },
  { src: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80", cat: "tech", cap: "CodeSprint finals in the computer lab" },
  { src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80", cat: "tech", cap: "RoboWar Arena, quarter-finals" },
  { src: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=900&q=80", cat: "cultural", cap: "Rangmanch, closing act" },
  { src: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80", cat: "cultural", cap: "Sur Sangam, main stage" },
  { src: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=900&q=80", cat: "cultural", cap: "Battle of the bands" },
  { src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80", cat: "cultural", cap: "Canvas Open, gallery wall" },
  { src: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=80", cat: "sports", cap: "Sprint Cup, 100m final" },
  { src: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=900&q=80", cat: "sports", cap: "Premier League, final whistle" },
  { src: "https://images.unsplash.com/photo-1547347298-4074fc3086f0?auto=format&fit=crop&w=900&q=80", cat: "sports", cap: "Court Clash, championship point" },
  { src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80", cat: "cultural", cap: "Opening ceremony crowd" },
  { src: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=80", cat: "sports", cap: "Relay handoff, heat 2" }
];

// in-memory registration store (no localStorage inside artifacts)
const REGISTRATIONS = [];
let ticketCounter = 118; // starting sequence so it feels "live"

// ===== Nav toggle =====
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", open ? "true" : "false");
});
navLinks.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => navLinks.classList.remove("is-open"))
);

// ===== Render event board =====
const eventBoard = document.getElementById("eventBoard");
const regEventSelect = document.getElementById("regEvent");

function categoryLabel(cat) {
  return { tech: "Tech", cultural: "Cultural", sports: "Sports", workshop: "Workshop" }[cat] || cat;
}

function renderEvents(filter = "all") {
  eventBoard.innerHTML = "";
  const list = EVENTS.filter(e => filter === "all" || e.category === filter);
  list.forEach(ev => {
    const card = document.createElement("article");
    card.className = "poster";
    card.innerHTML = `
      <span class="poster-tag tag-${ev.category}">${categoryLabel(ev.category)}</span>
      <h3>${ev.title}</h3>
      <div class="poster-meta">${ev.date}<br>${ev.venue}</div>
      <p class="desc">${ev.desc}</p>
      <div class="poster-foot">
        <span class="poster-seats">${ev.seats} seats</span>
        <a href="#register" class="poster-btn" data-event-id="${ev.id}">Register</a>
      </div>
    `;
    eventBoard.appendChild(card);
  });
}

function populateEventSelect() {
  EVENTS.forEach(ev => {
    const opt = document.createElement("option");
    opt.value = ev.id;
    opt.textContent = `${ev.title} — ${ev.date}`;
    regEventSelect.appendChild(opt);
  });
}

renderEvents();
populateEventSelect();
document.getElementById("statEvents").textContent = EVENTS.length;

// event board filter chips
document.getElementById("filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll("#filters .chip").forEach(c => c.classList.remove("is-active"));
  btn.classList.add("is-active");
  renderEvents(btn.dataset.filter);
});

// clicking "Register" on a poster pre-selects the event
eventBoard.addEventListener("click", (e) => {
  const link = e.target.closest("[data-event-id]");
  if (!link) return;
  regEventSelect.value = link.dataset.eventId;
});

// ===== Gallery =====
const galleryGrid = document.getElementById("galleryGrid");
function renderGallery(filter = "all") {
  galleryGrid.innerHTML = "";
  GALLERY.filter(g => filter === "all" || g.cat === filter).forEach(g => {
    const div = document.createElement("div");
    div.className = "gphoto";
    div.innerHTML = `<img src="${g.src}" alt="${g.cap}" loading="lazy"><div class="gphoto-cap">${g.cap}</div>`;
    div.addEventListener("click", () => openLightbox(g.src, g.cap));
    galleryGrid.appendChild(div);
  });
}
renderGallery();

document.getElementById("galleryFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll("#galleryFilters .chip").forEach(c => c.classList.remove("is-active"));
  btn.classList.add("is-active");
  renderGallery(btn.dataset.gfilter);
});

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
function openLightbox(src, cap) {
  lightboxImg.src = src;
  lightboxImg.alt = cap;
  lightboxCaption.textContent = cap;
  lightbox.classList.remove("hidden");
}
document.getElementById("lightboxClose").addEventListener("click", () => lightbox.classList.add("hidden"));
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.classList.add("hidden"); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") lightbox.classList.add("hidden"); });

// ===== Helpers: validation =====
function setError(id, msg) {
  const el = document.getElementById(`err-${id}`);
  const input = document.getElementById(id);
  if (el) el.textContent = msg || "";
  if (input) input.classList.toggle("invalid", !!msg);
}

function validateField(id, condition, msg) {
  if (!condition) { setError(id, msg); return false; }
  setError(id, "");
  return true;
}

// ===== Registration form =====
const regForm = document.getElementById("regForm");
const confirmCard = document.getElementById("confirmCard");
const stubNum = document.getElementById("stubNum");

function refreshStubPreview() {
  stubNum.textContent = `#MUJ-${String(ticketCounter + 1).padStart(4, "0")}`;
}
refreshStubPreview();

regForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const phone = document.getElementById("regPhone").value.trim();
  const rollNo = document.getElementById("regId").value.trim();
  const dept = document.getElementById("regDept").value;
  const eventId = regEventSelect.value;
  const teamSize = document.getElementById("regTeam").value;

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRe = /^[0-9]{10}$/;

  let ok = true;
  ok = validateField("regName", name.length >= 2, "Enter your full name.") && ok;
  ok = validateField("regEmail", emailRe.test(email), "Enter a valid email address.") && ok;
  ok = validateField("regPhone", phoneRe.test(phone), "Enter a valid 10-digit phone number.") && ok;
  ok = validateField("regId", rollNo.length >= 3, "Enter your registration or roll number.") && ok;
  ok = validateField("regDept", dept !== "", "Select your department.") && ok;
  ok = validateField("regEvent", eventId !== "", "Select an event.") && ok;
  ok = validateField("regTeam", teamSize >= 1 && teamSize <= 10, "Team size must be between 1 and 10.") && ok;

  if (!ok) return;

  ticketCounter += 1;
  const ticketId = `MUJ-${String(ticketCounter).padStart(4, "0")}`;
  const eventObj = EVENTS.find(ev => ev.id === eventId);

  REGISTRATIONS.push({ ticketId, name, email, phone, rollNo, dept, eventId, teamSize });
  document.getElementById("statReg").textContent = REGISTRATIONS.length;

  document.getElementById("confName").textContent = name;
  document.getElementById("confEvent").textContent = eventObj ? eventObj.title : "—";
  document.getElementById("confTeam").textContent = teamSize;
  document.getElementById("confDept").textContent = dept;
  document.getElementById("confId").textContent = `#${ticketId}`;
  document.getElementById("confStubNum").textContent = `#${ticketId}`;

  regForm.classList.add("hidden");
  confirmCard.classList.remove("hidden");
});

document.getElementById("newRegBtn").addEventListener("click", () => {
  regForm.reset();
  document.getElementById("regTeam").value = 1;
  refreshStubPreview();
  confirmCard.classList.add("hidden");
  regForm.classList.remove("hidden");
});

// ===== Contact form =====
const contactForm = document.getElementById("contactForm");
const contactSuccess = document.getElementById("contactSuccess");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("cName").value.trim();
  const email = document.getElementById("cEmail").value.trim();
  const subject = document.getElementById("cSubject").value.trim();
  const message = document.getElementById("cMessage").value.trim();
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let ok = true;
  ok = validateField("cName", name.length >= 2, "Enter your name.") && ok;
  ok = validateField("cEmail", emailRe.test(email), "Enter a valid email address.") && ok;
  ok = validateField("cSubject", subject.length >= 3, "Give it a short subject.") && ok;
  ok = validateField("cMessage", message.length >= 10, "Message should be at least 10 characters.") && ok;

  if (!ok) return;

  contactForm.classList.add("hidden");
  contactSuccess.classList.remove("hidden");
});

document.getElementById("newMsgBtn").addEventListener("click", () => {
  contactForm.reset();
  contactSuccess.classList.add("hidden");
  contactForm.classList.remove("hidden");
});

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();