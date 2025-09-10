// ===== Data (Edit this to customize) =====
const aboutHighlights = [
  "Full‑stack with Node.js, Express, React, MongoDB",
  "Strong in Java, Python, and SQL",
  "Love system design, performance and clean architecture",
  "Hackathon enthusiast and open‑source contributor"
];

const education = [
   { title: "M.C.A. — Master Computer Applications", org: "MAKAUT WB", year: "2021 – 2024", details: " Percentage: 75%" },
  { title: "B.C.A. — Bachelor Computer Applications", org: "Vidyasagar University", year: "2021 – 2024", details: " Courses: DSA, DBMS, OS, Networks ,Percentage: 79.98%" },
  { title: "Higher Secondary ", org: "Maljamuna K P Smriti Vidhyapith (H.S.) School", year: "2019 – 2021", details: "12th Percentage: 67.2%." },
  { title: " Secondary ", org: "Tararui Sri Ramkrishna Vidyabhaban School", year: "2019", details: "10th Percentage: 61%." }
];

const projects = [
  {
    title: "Travel Insurance Fraud Detection",
    type: "ml",
    about: "Classifies claims as genuine or fraudulent; includes data preprocessing, feature engineering, and model evaluation dashboard.",
    tags: ["Python", "scikit‑learn", "Pandas"],
    link: "#"
  },
  {
    title: "Wanderlust Booking App",
    type: "web",
    about: "Full‑stack MERN app for stays and experiences with auth, search, and payments.",
    tags: ["MongoDB", "Express",  "Node","Ejs"],
    link: "https://wanderlustgen.onrender.com/listings"
  },
  {
    title: "Protfolio Web",
    type: "web",
    about: "A personal portfolio built with Html,Css,Js",
    tags: ["JS", "LocalStorage", "Stripe"],
    link: "https://souvikportfoliosite.netlify.app/"
  },
  {
    title: "SmartNotes Android",
    type: "app",
    about: "Offline‑first notes app with sync-on‑demand and Markdown support.",
    tags: ["Kotlin", "Room", "WorkManager"],
    link: "#"
  }
];

const achievements = [
  { 
    title: "Joined hackathon in 2025 at Heritage Institute of Technology", 
    year: "2025", 
    note: "Built a disaster-relief coordination tool.", 
    img: "image/hackthon.jpg" 
  },
  { 
    title: "LeetCode — 100+ problems", 
    year: "2024", 
    note: "Top 10% contest rating (regional).", 
    img: "image/leetcode.png" 
  },
  { 
    title: "Open-source Contributor", 
    year: "2023", 
    note: "1-day Space Exploration Workshop in Midnapore City College", 
    img: "image/space2.jpg" 
  }
];

// ===== Helpers =====
const qs = s => document.querySelector(s);
const qsa = s => Array.from(document.querySelectorAll(s));

// ===== Theme Toggle =====
(function initTheme(){
  const saved = localStorage.getItem("theme");
  if(saved === "light"){ document.documentElement.classList.add("light"); }
  qs("#themeToggle").addEventListener("click", () => {
    document.documentElement.classList.toggle("light");
    localStorage.setItem("theme", document.documentElement.classList.contains("light") ? "light" : "dark");
  });
})();

// ===== Mobile Nav =====
(function initNav(){
  const burger = qs("#hamburger");
  const nav = qs("#nav");
  burger.addEventListener("click", ()=>{
    burger.classList.toggle("active");
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  // Close when clicking a link
  nav.addEventListener("click", (e)=>{
    if(e.target.tagName === "A"){ nav.classList.remove("open"); qs("#hamburger").classList.remove("active"); }
  });
})();

// ===== Dynamic Content Renderers =====
(function renderAbout(){
  const list = qs("#aboutHighlights");
  list.innerHTML = aboutHighlights.map(txt => `<li class="reveal">${txt}</li>`).join("");
})();

(function renderEducation(){
  const timeline = qs("#eduTimeline");
  timeline.innerHTML = education.map(e => `
    <div class="timeline__item reveal">
      <h3>${e.title}</h3>
      <div class="card__meta">${e.org} • ${e.year}</div>
      <p class="card__meta">${e.details}</p>
    </div>
  `).join("");
})();

(function renderProjects(){
  const grid = qs("#projectGrid");
  function toCard(p){
    return `
      <article class="card reveal" data-type="${p.type}">
        <div class="card__body">
          <h3 class="card__title">${p.title}</h3>
          <p class="card__meta">${p.about}</p>
          <div class="card__tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div>
          ${p.link ? `<p style="margin-top:10px"><a class="btn btn--sm" href="${p.link}" target="_blank" rel="noopener">Open</a></p>` : ""}
        </div>
      </article>
    `;
  }
  grid.innerHTML = projects.map(toCard).join("");

  // Filtering
  qsa(".chip").forEach(chip => chip.addEventListener("click", () => {
    qsa(".chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    const f = chip.dataset.filter;
    qsa("#projectGrid .card").forEach(card => {
      card.style.display = (f === "all" || card.dataset.type === f) ? "flex" : "none";
    });
  }));
})();

(function renderAchievements(){
  const ul = qs("#achievementsList");
  ul.innerHTML = achievements.map(a=>`
    <li class="reveal achievement-item">
      <div class="achievement-text">
        <strong>${a.title}</strong> — <span class="card__meta">${a.note}</span>
        <span class="badge">${a.year}</span>
      </div>
      ${a.img ? `<div class="achievement-img"><img src="${a.img}" alt="${a.title} proof"></div>` : ""}
    </li>
  `).join("");
})();

// ===== Stats Counter =====
(function animateCounters(){
  const nums = qsa(".stat__num");
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const el = entry.target;
        const target = +el.dataset.count;
        let curr = 0;
        const step = Math.max(1, Math.ceil(target/100));
        const int = setInterval(()=>{
          curr += step; if(curr >= target){ curr = target; clearInterval(int); }
          el.textContent = curr;
        }, 16);
        obs.unobserve(el);
      }
    });
  }, { threshold: 1 });
  nums.forEach(n=>obs.observe(n));
})();

// ===== Reveal on scroll =====
(function revealOnScroll(){
  const els = qsa(".reveal");
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  }, {threshold: .2});
  els.forEach(el=>io.observe(el));
})();

// ===== Footer Year =====
qs("#year").textContent = new Date().getFullYear();
// Contact form validation
const form = document.getElementById("contactForm");
const msg = document.getElementById("formMessage");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    msg.textContent = "⚠️ Please fill in all fields.";
    msg.style.color = "orange";
    return;
  }
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
    msg.textContent = "⚠️ Enter a valid email.";
    msg.style.color = "orange";
    return;
  }
  msg.textContent = "✅ Thank you! Your message has been sent (demo only).";
  msg.style.color = "lightgreen";
  form.reset();
});


// Form submission
document.getElementById('contactForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    if (name && email && message) {
        try {
            const response = await fetch("https://formspree.io/f/xdklebjn", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, message })
            });

            if (response.ok) {
                alert("✅ Thank you for your message! I’ll get back to you soon.");
                this.reset();
            } else {
                alert("❌ Oops! Something went wrong. Please try again.");
            }
        } catch (error) {
            alert("⚠️ Error: " + error.message);
        }
    } else {
        alert("⚠️ Please fill out all fields.");
    }
});

