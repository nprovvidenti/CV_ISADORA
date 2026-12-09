const skills = [
  { label: "Língua Portuguesa", chart: "Português", value: 5 },
  { label: "Espanhol", chart: "Espanhol", value: 5 },
  { label: "Português adicional", chart: "Adicional", value: 5 },
  { label: "Inclusão", chart: "Inclusão", value: 4 },
  { label: "Interculturalidade", chart: "Intercultural", value: 5 },
  { label: "Planejamento", chart: "Planejar", value: 5 },
  { label: "Comunicação", chart: "Comunicar", value: 5 },
  { label: "Tutoria", chart: "Tutoria", value: 4 },
];

const accent = "#d43d52";

function initSkillsChart() {
  const canvas = document.getElementById("skillsChart");
  const legend = document.getElementById("skillsLegend");
  if (!canvas || typeof Chart === "undefined") return;

  legend.innerHTML = skills
    .map(
      (skill) => `
      <li>
        <span class="dot" aria-hidden="true"></span>
        <span>${skill.label}</span>
        <span class="value">${skill.value}/5</span>
      </li>`
    )
    .join("");

  new Chart(canvas, {
    type: "radar",
    data: {
      labels: skills.map((skill) => skill.chart),
      datasets: [
        {
          data: skills.map((skill) => skill.value),
          backgroundColor: "rgba(212, 61, 82, 0.22)",
          borderColor: accent,
          borderWidth: 2,
          pointBackgroundColor: accent,
          pointBorderColor: "#fff",
          pointRadius: 3,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      layout: { padding: 8 },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => `${ctx.raw}/5`,
          },
        },
      },
      scales: {
        r: {
          min: 0,
          max: 5,
          ticks: { stepSize: 1, display: false },
          grid: { color: "rgba(255, 255, 255, 0.08)" },
          angleLines: { color: "rgba(255, 255, 255, 0.08)" },
          pointLabels: {
            color: "rgba(255, 255, 255, 0.7)",
            font: { size: 10, family: "DM Sans, system-ui, sans-serif" },
          },
        },
      },
    },
  });
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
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
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

function initNav() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  const links = [...document.querySelectorAll(".main-nav a")];
  const backToTop = document.querySelector(".back-to-top");
  const yearEl = document.getElementById("year");

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });
  }

  links.forEach((link) => {
    link.addEventListener("click", () => {
      nav?.classList.remove("is-open");
      toggle?.setAttribute("aria-expanded", "false");
      toggle?.setAttribute("aria-label", "Abrir menu");
    });
  });

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    header?.classList.toggle("is-scrolled", y > 8);
    backToTop?.classList.toggle("is-visible", y > 400);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!sections.length || !("IntersectionObserver" in window)) return;

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        links.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === id);
        });
      });
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
  );

  sections.forEach((section) => spy.observe(section));
}

document.addEventListener("DOMContentLoaded", () => {
  initReveal();
  initNav();
  initSkillsChart();
});
