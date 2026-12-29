const SKILL_GROUPS = [
  {
    key: "languages",
    title: "Languages",
    items: ["Python", "C", "SQL", "JavaScript"]
  },
  {
    key: "ml",
    title: "Machine Learning",
    items: [
      "TensorFlow",
      "Keras",
      "scikit-learn",
      "Pandas",
      "Gradio",
      "Data Preprocessing",
      "Feature Scaling",
      "Model Evaluation"
    ]
  },
  {
    key: "security",
    title: "Security",
    items: [
      "Web Application Security",
      "Network Attack Detection (DDoS)",
      "Threat Landscape Fundamentals",
      "Cloud Security Fundamentals"
    ]
  },
  {
    key: "cloud",
    title: "Cloud & Networking",
    items: [
      "AWS (Cloud Development & Security)",
      "Google Cloud Security Fundamentals",
      "TCP/IP Networking (CCNA ITN)"
    ]
  },
  {
    key: "tools",
    title: "Web & Tools",
    items: ["HTML", "CSS", "JavaScript", "Linux/UNIX", "Git", "GitHub", "GitHub Pages", "VS Code"]
  }
];

const PROJECTS = [
  {
    id: "ddos",
    category: "ml",
    label: "AI / ML · SECURITY",
    title: "AI-Based DDoS Attack Detection",
    stack: ["Python", "TensorFlow", "Keras", "scikit-learn", "Pandas", "Gradio"],
    summary:
      "Neural network classifying network traffic as Benign, SYN flood, or UDP flood on CIC-DDOS2019 with 99.7% test accuracy.",
    bullets: [
      "Cleaned and preprocessed ~87,000 traffic records.",
      "Scaled 65 flow features with scikit-learn for training and evaluation.",
      "Built a Gradio app accepting CSV uploads and returning attack classes with confidence scores."
    ]
  },
  {
    id: "skillora",
    category: "web",
    label: "WEB · MARKETPLACE",
    title: "Skillora, Smart Freelance Talent Marketplace",
    stack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    summary:
      "Marketplace workflow where clients post projects and freelancers browse opportunities and submit bids.",
    bullets: [
      "Designed separate client and freelancer dashboards with responsive layouts.",
      "Implemented clear navigation and project discovery flows.",
      "Deployed frontend on GitHub Pages with backend and database integration planned next."
    ]
  }
];

const CERTIFICATIONS = [
  "CCNA: Introduction to Networks · Cisco Networking Academy (Nov 2025)",
  "AWS Academy Graduate: Cloud Developing (40h) & Cloud Security Builder (12h) (2025)",
  "AWS Technical Essentials · AWS Training & Certification (Jun 2026)",
  "Introduction to the Threat Landscape 3.0 · Fortinet (Jun 2026)",
  "Trust and Security with Google Cloud · Simplilearn SkillUp (Jun 2026)",
  "IBM SkillsBuild AI Series (8 courses): AI Foundations, ML, Deep Neural Networks, NLP, GenAI, AI at Scale",
  "Complete UNIX and Linux OS Fundamentals · Infosys Springboard (Feb 2025)",
  "Python (Basic) · HackerRank Skill Certification (Nov 2024)"
];

const skillsGrid = document.getElementById("skillsGrid");
const skillTabs = document.getElementById("skillTabs");
const projectsGrid = document.getElementById("projectsGrid");
const projectFilters = document.getElementById("projectFilters");
const certsGrid = document.getElementById("certsGrid");

function setPressedState(container, activeBtn) {
  container.querySelectorAll(".chip").forEach((chip) => {
    const isActive = chip === activeBtn;
    chip.classList.toggle("active", isActive);
    chip.setAttribute("aria-pressed", String(isActive));
  });
}

function renderSkills(filter = "all") {
  const groups = filter === "all" ? SKILL_GROUPS : SKILL_GROUPS.filter((g) => g.key === filter);
  skillsGrid.innerHTML = groups
    .map(
      (group) => `
      <div class="glass-card">
        <h3>${group.title}</h3>
        <div class="tags">
          ${group.items.map((item) => `<span class="tag">${item}</span>`).join("")}
        </div>
      </div>
    `
    )
    .join("");
}

function renderProjects(filter = "all") {
  const items = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  projectsGrid.innerHTML = items
    .map(
      (p) => `
      <article class="glass-card project-card">
        <p class="mono-label">${p.label}</p>
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <div class="tags">${p.stack.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
        <button type="button" class="btn-secondary" data-open-project="${p.id}">Inspect Details</button>
      </article>
    `
    )
    .join("");
}

function renderCertifications() {
  certsGrid.innerHTML = CERTIFICATIONS.map(
    (cert) => `<div class="glass-card cert-item">${cert}</div>`
  ).join("");
}

skillTabs.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-skill]");
  if (!btn) return;
  setPressedState(skillTabs, btn);
  renderSkills(btn.dataset.skill);
});

projectFilters.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-filter]");
  if (!btn) return;
  setPressedState(projectFilters, btn);
  renderProjects(btn.dataset.filter);
});

// Modal logic with Escape key and focus restore
const modal = document.getElementById("projectModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalClose = document.getElementById("modalClose");
let lastFocusedElement = null;

function openModal(projectId, triggerEl) {
  const project = PROJECTS.find((item) => item.id === projectId);
  if (!project) return;
  lastFocusedElement = triggerEl || document.activeElement;
  document.getElementById("modalCategory").textContent = project.label;
  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalDesc").textContent = project.summary;
  document.getElementById("modalBullets").innerHTML = project.bullets.map((b) => `<li>${b}</li>`).join("");
  document.getElementById("modalTags").innerHTML = project.stack.map((t) => `<span class="tag">${t}</span>`).join("");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  modalClose.focus();
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

projectsGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-open-project]");
  if (btn) openModal(btn.dataset.openProject, btn);
});

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) {
    closeModal();
  }
});

// Toast & email copy
const toast = document.getElementById("toast");
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

document.getElementById("copyEmailBtn").addEventListener("click", async (e) => {
  const email = e.currentTarget.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    showToast(`Copied ${email}`);
  } catch {
    showToast(email);
  }
});

// Mobile nav
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function setMenuOpen(isOpen) {
  navLinks.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(!navLinks.classList.contains("open"));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

// Contact form demo
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  document.getElementById("formStatus").textContent =
    `Thanks, ${data.get("name")} — connect Formspree or another form endpoint to receive messages live.`;
  e.target.reset();
});

// Minimal scroll reveal
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

renderSkills();
renderProjects();
renderCertifications();
const avatarWrap = document.getElementById("avatarWrap");
const profilePhoto = document.getElementById("profilePhoto");

if (avatarWrap && profilePhoto) {
  const showPhoto = () => {
    if (profilePhoto.complete && profilePhoto.naturalWidth > 0) {
      avatarWrap.classList.add("has-photo");
    }
  };

  profilePhoto.addEventListener("load", showPhoto);
  profilePhoto.addEventListener("error", () => {
    profilePhoto.remove();
    avatarWrap.classList.remove("has-photo");
  });

  showPhoto();
}
