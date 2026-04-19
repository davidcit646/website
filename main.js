document.getElementById("year").textContent = new Date().getFullYear();

const header = document.getElementById("site-header");
const setHeaderScrolled = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 12);
};
setHeaderScrolled();
window.addEventListener("scroll", setHeaderScrolled, { passive: true });

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const reveals = document.querySelectorAll(".reveal");
if (reduceMotion) {
  reveals.forEach((el) => el.classList.add("is-visible"));
} else if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  reveals.forEach((el) => observer.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-visible"));
}

/* --- Workflow screenshot carousel (single-slide layout; avoids huge scroll height) --- */
(() => {
  const root = document.querySelector("[data-carousel]");
  if (!root) return;

  const slides = root.querySelectorAll(".carousel-slide");
  const dotsHost = root.querySelector("[data-carousel-dots]");
  const statusEl = root.querySelector("[data-carousel-status]");
  const prevBtn = root.querySelector("[data-carousel-prev]");
  const nextBtn = root.querySelector("[data-carousel-next]");

  if (slides.length < 2 || !dotsHost) return;

  const total = slides.length;
  let index = 0;
  let autoplayId = null;
  const AUTOPLAY_MS = 8500;
  const motionCarousel = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function buildDots() {
    dotsHost.innerHTML = "";
    slides.forEach((_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "carousel-dot";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-label", `Screenshot ${i + 1} of ${total}`);
      b.addEventListener("click", () => go(i));
      dotsHost.appendChild(b);
    });
  }

  function syncDots() {
    const dots = dotsHost.querySelectorAll(".carousel-dot");
    dots.forEach((dot, i) => {
      const on = i === index;
      dot.setAttribute("aria-selected", on ? "true" : "false");
      if (on) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  }

  function go(nextIndex) {
    index = ((nextIndex % total) + total) % total;
    slides.forEach((slide, i) => {
      slide.toggleAttribute("hidden", i !== index);
    });
    if (statusEl) statusEl.textContent = `Slide ${index + 1} of ${total}`;
    syncDots();
  }

  buildDots();
  go(0);

  prevBtn?.addEventListener("click", () => go(index - 1));
  nextBtn?.addEventListener("click", () => go(index + 1));

  root.tabIndex = 0;
  root.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    }
  });

  function startAutoplay() {
    if (motionCarousel) return;
    stopAutoplay();
    autoplayId = window.setInterval(() => go(index + 1), AUTOPLAY_MS);
  }

  function stopAutoplay() {
    if (autoplayId != null) window.clearInterval(autoplayId);
    autoplayId = null;
  }

  root.addEventListener("mouseenter", stopAutoplay);
  root.addEventListener("mouseleave", startAutoplay);
  root.addEventListener("focusin", stopAutoplay);
  root.addEventListener("focusout", () => {
    window.setTimeout(() => {
      if (!root.contains(document.activeElement)) startAutoplay();
    }, 0);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAutoplay();
    else startAutoplay();
  });

  startAutoplay();
})();
