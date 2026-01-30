// app.js

// Scroll progress
const progressBar = document.getElementById("progressBar");
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${percent}%`;
});

// Mobile nav
const navToggle = document.getElementById("navToggle");
const navDrawer = document.getElementById("navDrawer");

navToggle?.addEventListener("click", () => {
  const isOpen = navDrawer.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navDrawer.setAttribute("aria-hidden", String(!isOpen));
});

navDrawer?.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    navDrawer.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navDrawer.setAttribute("aria-hidden", "true");
  });
});

// Accordion
const accordion = document.querySelector(".accordion");
const panel = document.getElementById("legalNote");

accordion?.addEventListener("click", () => {
  const expanded = accordion.getAttribute("aria-expanded") === "true";
  accordion.setAttribute("aria-expanded", String(!expanded));
  panel.hidden = expanded ? true : false;
});
