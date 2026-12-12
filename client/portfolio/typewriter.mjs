const typewriter = document.querySelector(".typewriter");
const value = typewriter.querySelector(".typewriter-value");
const control = typewriter.querySelector(".typewriter-control");
const icon = control.firstElementChild;
const phrases = Array.from(
  typewriter.querySelectorAll(".typewriter-phrase > span"),
  item => item.textContent,
);
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let phraseIndex = 0;
let length = phrases[0].length;
let deleting = true;
let timeout;
let paused = false;

function tick() {
  const phrase = phrases[phraseIndex];
  length += deleting ? -1 : 1;
  value.textContent = phrase.slice(0, length);

  if (length === 0) {
    phraseIndex = (phraseIndex + 1) % phrases.length;
    deleting = false;
    timeout = window.setTimeout(tick, 160);
  } else if (length === phrase.length) {
    deleting = true;
    timeout = window.setTimeout(tick, 2400);
  } else {
    timeout = window.setTimeout(tick, deleting ? 30 : 66);
  }
}

function updateMotion() {
  window.clearTimeout(timeout);
  control.hidden = reducedMotion.matches;
  control.setAttribute("aria-label", paused ? control.dataset.resume : control.dataset.pause);
  icon.textContent = paused ? "▶" : "Ⅱ";
  const running = !paused && !reducedMotion.matches;
  typewriter.toggleAttribute("data-running", running);
  if (reducedMotion.matches) phraseIndex = 0;
  value.textContent = phrases[phraseIndex];
  length = phrases[phraseIndex].length;
  deleting = true;
  if (running) timeout = window.setTimeout(tick, 2400);
}

control.addEventListener("click", () => {
  paused = !paused;
  updateMotion();
});
reducedMotion.addEventListener("change", updateMotion);
updateMotion();
