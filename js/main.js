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

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function bindReveal() {
  const nodes = document.querySelectorAll(
    "main .section, main .stats, .icon-card, .speaker-card, .attend-card, .contact-card, .agenda-card, .form-card, .obj-main, .fact",
  );
  if (!nodes.length) return;
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    nodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );
  nodes.forEach((node) => {
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      node.classList.add("reveal", "is-visible");
      return;
    }
    node.classList.add("reveal");
    observer.observe(node);
  });
}

function bindParallax() {
  if (prefersReducedMotion()) return;
  const layers = Array.from(document.querySelectorAll("[data-parallax]"));
  if (!layers.length) return;
  let ticking = false;
  const update = () => {
    layers.forEach((layer) => {
      const rect = layer.getBoundingClientRect();
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -0.06;
      layer.style.backgroundPosition = `center calc(50% + ${offset.toFixed(1)}px)`;
    });
    ticking = false;
  };
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  };
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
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
  window.setInterval(tick, 1000);
}

bindMenu();
bindCurrentNav();
bindCountdown();
bindReveal();
bindParallax();
bindRegistrationForm(document.getElementById("register-form"));
