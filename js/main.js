import { bindRegistrationForm } from "./register.js";

function bindMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  const close = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", close);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
}

function bindCurrentNav() {
  const links = Array.from(document.querySelectorAll("#site-nav a[href^='#']"));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  if (!sections.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = "#" + entry.target.id;
        links.forEach((link) => {
          if (link.getAttribute("href") === id) link.setAttribute("aria-current", "page");
          else link.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 },
  );
  sections.forEach((section) => observer.observe(section));
}

function bindCountdown() {
  const root = document.querySelector(".countdown[data-target]");
  if (!root) return;
  const target = Date.parse(root.getAttribute("data-target"));
  if (Number.isNaN(target)) return;
  const nums = {
    days: root.querySelector('[data-unit="days"]'),
    hours: root.querySelector('[data-unit="hours"]'),
    minutes: root.querySelector('[data-unit="minutes"]'),
    seconds: root.querySelector('[data-unit="seconds"]'),
  };

  const tick = () => {
    let diff = Math.max(0, target - Date.now());
    const days = Math.floor(diff / 86400000);
    diff -= days * 86400000;
    const hours = Math.floor(diff / 3600000);
    diff -= hours * 3600000;
    const minutes = Math.floor(diff / 60000);
    diff -= minutes * 60000;
    const seconds = Math.floor(diff / 1000);
    const pad = (n) => String(n).padStart(2, "0");
    if (nums.days) nums.days.textContent = String(days);
    if (nums.hours) nums.hours.textContent = pad(hours);
    if (nums.minutes) nums.minutes.textContent = pad(minutes);
    if (nums.seconds) nums.seconds.textContent = pad(seconds);
  };

  tick();
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.setInterval(tick, reduce ? 1000 : 1000);
}

bindMenu();
bindCurrentNav();
bindCountdown();
bindRegistrationForm(document.getElementById("register-form"));
