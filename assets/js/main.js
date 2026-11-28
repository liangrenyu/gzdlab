const root = document.documentElement;
const header = document.querySelector(".site-header");
const progressBar = document.querySelector(".page-progress span");
const backToTop = document.querySelector(".back-to-top");
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function updateScrollUI() {
  const scrollTop = window.scrollY;
  const scrollable = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  const progress = Math.min(scrollTop / scrollable, 1);

  header?.classList.toggle("is-scrolled", scrollTop > 12);
  backToTop?.classList.toggle("is-visible", scrollTop > 720);

  if (progressBar) {
    progressBar.style.transform = `scaleX(${progress})`;
  }
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

function setMenu(open) {
  if (!menuToggle || !mobileMenu) return;

  menuToggle.setAttribute("aria-expanded", String(open));
  mobileMenu.setAttribute("aria-hidden", String(!open));
  mobileMenu.inert = !open;
  mobileMenu.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);

  if (open) {
    mobileMenu.querySelector("a")?.focus();
  }
}

menuToggle?.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle?.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuToggle.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 940 && menuToggle?.getAttribute("aria-expanded") === "true") {
    setMenu(false);
  }
});

const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
);

revealElements.forEach((element) => revealObserver.observe(element));

const numberFormatter = new Intl.NumberFormat("en-US");

function animateCounter(element) {
  if (element.dataset.counted === "true") return;
  element.dataset.counted = "true";

  const target = Number(element.dataset.count);
  if (!Number.isFinite(target)) return;
  if (reduceMotion.matches) {
    element.textContent = numberFormatter.format(target);
    return;
  }

  const duration = 1150;
  const start = performance.now();

  function frame(now) {
    const elapsed = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - elapsed, 3);
    element.textContent = numberFormatter.format(Math.round(target * eased));
    if (elapsed < 1) requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      countObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll("[data-count]").forEach((element) => countObserver.observe(element));

const navLinks = [...document.querySelectorAll("[data-nav]")];
const navSections = navLinks
  .map((link) => document.getElementById(link.dataset.nav))
  .filter(Boolean);

const navObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === visible.target.id);
    });
  },
  { rootMargin: "-22% 0px -62% 0px", threshold: [0, 0.1, 0.35] }
);

navSections.forEach((section) => navObserver.observe(section));

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
    });
  });
}

const networkReadout = {
  gene: document.querySelector("[data-readout-gene]"),
  note: document.querySelector("[data-readout-note]"),
  index: document.querySelector(".network-readout .readout-index")
};

document.querySelectorAll(".network-node[data-gene]").forEach((node, index) => {
  const selectNode = () => {
    if (!networkReadout.gene || !networkReadout.note || !networkReadout.index) return;
    networkReadout.gene.textContent = node.dataset.gene;
    networkReadout.note.textContent = node.dataset.note;
    networkReadout.index.textContent = `Node ${String(index).padStart(2, "0")}`;
  };

  node.addEventListener("pointerenter", selectNode);
  node.addEventListener("focus", selectNode);
});

const toast = document.querySelector(".toast");
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

async function copyText(text) {
  if (navigator.clipboard?.writeText && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  const copied = document.execCommand("copy");
  area.remove();

  if (!copied) throw new Error("Copy failed");
}

document.querySelectorAll("[data-copy-target]").forEach((button) => {
  button.addEventListener("click", async () => {
    const source = document.getElementById(button.dataset.copyTarget);
    if (!source) return;

    try {
      await copyText(source.textContent.trim());
      showToast("引用已复制到剪贴板");
    } catch {
      showToast("复制失败，请手动选择引用文本");
    }
  });
});

backToTop?.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: reduceMotion.matches ? "auto" : "smooth"
  });
});

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

root.classList.add("interactive");
