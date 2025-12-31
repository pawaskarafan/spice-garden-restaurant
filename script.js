/* ==============================
   SELECT ELEMENTS
============================== */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");
const fadeElements = document.querySelectorAll(".fade-in");
const form = document.querySelector(".contact-form");
const msg = document.querySelector(".form-msg");
const darkToggle = document.getElementById("darkToggle");

/* ==============================
   ACTIVE NAV ON SCROLL
============================== */
window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;

    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

/* ==============================
   SMOOTH SCROLL (NAV CLICK)
============================== */
navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();

    const targetId = link.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* ==============================
   FADE-IN ON SCROLL
============================== */
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (prefersReducedMotion) {
  fadeElements.forEach(el => el.classList.add("show"));
} else {
  window.addEventListener("scroll", () => {
    fadeElements.forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight - 100) {
        el.classList.add("show");
      }
    });
  });
}

/* ==============================
   CONTACT FORM (DEMO)
============================== */
if (form && msg) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    msg.textContent = "Thank you! Your message has been sent.";
    form.reset();
  });
}

/* ==============================
   DARK MODE TOGGLE
============================== */

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  darkToggle.textContent = "☀️";
}

// Click toggle
darkToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  darkToggle.textContent = isDark ? "☀️" : "🌙";
});

// Keyboard accessibility (Enter / Space)
darkToggle.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    darkToggle.click();
  }
});

/* ==============================
   DEBUG
============================== */
console.log("✅ Website loaded successfully");
