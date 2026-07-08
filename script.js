// ============================================================
// SOLSTICE TRAIL CO — nav interactions
// Handles: 1) style change on scroll, 2) hover waypoint marker,
// 3) mobile menu toggle. Runs identically on every page since
// every page loads this same script against the same nav markup.
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("siteNav");
  const track = document.getElementById("navTrack");
  const waypoint = document.getElementById("navWaypoint");
  const links = Array.from(document.querySelectorAll(".nav-link"));
  const toggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  // ---- 1. change nav style once the page has scrolled past the hero ----
  const SCROLL_THRESHOLD = 40;
  let ticking = false;

  function updateNavOnScroll() {
    if (window.scrollY > SCROLL_THRESHOLD) {
      nav.classList.add("is-scrolled");
    } else {
      nav.classList.remove("is-scrolled");
    }
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(updateNavOnScroll);
      ticking = true;
    }
  });
  updateNavOnScroll(); // set correct state on load (e.g. if page loads mid-scroll)

  // ---- 2. waypoint marker glides beneath the hovered / active link ----
  function placeWaypoint(el) {
    if (!el || !track) return;
    const trackRect = track.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    waypoint.style.left = rect.left - trackRect.left + "px";
    waypoint.style.width = rect.width + "px";
    waypoint.classList.add("is-visible");
  }

  const activeLink = links.find((l) => l.classList.contains("is-active"));

  links.forEach((link) => {
    link.addEventListener("mouseenter", () => placeWaypoint(link));
  });

  navLinks?.addEventListener("mouseleave", () => {
    if (activeLink) {
      placeWaypoint(activeLink);
    } else {
      waypoint.classList.remove("is-visible");
    }
  });

  window.addEventListener("resize", () => {
    if (activeLink) placeWaypoint(activeLink);
  });

  if (activeLink) placeWaypoint(activeLink);

  // ---- 3. mobile menu toggle ----
  toggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // close mobile menu after tapping a link
  links.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      toggle?.setAttribute("aria-expanded", "false");
    });
  });
});
