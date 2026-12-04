const letterContent = [
  "Dear Baby Fati,",
  "Some minds have a way of making the world feel more carefully drawn — as if curiosity were a compass and kindness a precise, unspoken equation.",
  "Perhaps a thousand formulas could describe the universe, yet none could quite explain the quiet beauty of the questions you carry, the discipline behind your dreams, or the way your presence makes ordinary moments feel considered.",
  "May this next year give you room to study boldly, create freely, and keep becoming the person your ambitions are already sketching. You are admired, genuinely and without exaggeration — for the mind, the heart, and the future they will build."
];

const elements = {
  envelope: document.querySelector("#envelope"),
  letter: document.querySelector("#letter"),
  poetry: document.querySelector("#poetry"),
  envelopeButton: document.querySelector("#envelopeButton"),
  openCue: document.querySelector("#openCue"),
  topbar: document.querySelector("#topbar"),
  letterBody: document.querySelector("#letterBody")
};

elements.letterBody.innerHTML = letterContent
  .map(paragraph => `<p>${paragraph}</p>`)
  .join("");

let isOpening = false;

function navigateTo(sectionId) {
  if (!["envelope", "letter", "poetry"].includes(sectionId)) return;

  if (sectionId === "envelope") {
    isOpening = false;
    elements.envelopeButton.classList.remove("opening");
    elements.envelopeButton.setAttribute("aria-expanded", "false");
    elements.openCue.removeAttribute("aria-label");
  }

  document.querySelectorAll(".experience").forEach(section => {
    section.classList.toggle("active", section.id === sectionId);
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.go === sectionId);
  });

  elements.topbar.classList.toggle("manuscript-mode", sectionId === "poetry");
  window.scrollTo({ top: 0, behavior: "smooth" });
  history.replaceState(null, "", `#${sectionId}`);

  const heading = document.querySelector(`#${sectionId} h1, #${sectionId} h2`);
  if (heading) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
}

function openEnvelope() {
  if (isOpening) return;
  isOpening = true;
  elements.envelopeButton.classList.add("opening");
  elements.envelopeButton.setAttribute("aria-expanded", "true");
  elements.openCue.setAttribute("aria-label", "Opening the envelope");

  window.setTimeout(() => navigateTo("letter"), 1450);
}

elements.envelopeButton.addEventListener("click", openEnvelope);
elements.openCue.addEventListener("click", openEnvelope);

document.querySelectorAll("[data-go]").forEach(control => {
  control.addEventListener("click", () => navigateTo(control.dataset.go));
});

window.addEventListener("scroll", () => {
  elements.topbar.classList.toggle("scrolled", window.scrollY > 24);
}, { passive: true });

window.addEventListener("keydown", event => {
  if (event.key === "Escape") navigateTo("envelope");
  if (event.key === "Enter" && event.target === elements.openCue) openEnvelope();
});

window.addEventListener("hashchange", () => {
  const sectionId = location.hash.slice(1);
  if (["envelope", "letter", "poetry"].includes(sectionId)) {
    navigateTo(sectionId);
  }
});

const initialSection = ["envelope", "letter", "poetry"].includes(location.hash.slice(1))
  ? location.hash.slice(1)
  : "envelope";

navigateTo(initialSection);
