// Steamer: tap a dumpling to see its filling
const dumplings = document.querySelectorAll(".dumpling");
dumplings.forEach((d) => d.addEventListener("click", () => {
  dumplings.forEach((o) => o.setAttribute("aria-pressed", String(o === d)));
  document.getElementById("pick-name").textContent = d.dataset.name;
  document.getElementById("pick-price").textContent = d.dataset.price;
  document.getElementById("pick-desc").textContent = d.dataset.desc;
}));

// Hours: highlight today and say whether we're open (Hamilton time)
const now = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Toronto" }));
const row = document.querySelector(`tr[data-day="${now.getDay()}"]`);
row.classList.add("today");
const [open, close] = row.dataset.open.split("-").map(Number);
const mins = now.getHours() * 60 + now.getMinutes();
document.getElementById("status").textContent =
  !close ? "Closed today" :
  mins < open ? "Opens today at 11:30 am" :
  mins < close ? `Open now until ${close / 60 - 12} pm` : "Closed for the night";

// Scroll parallax, skipped for people who prefer less motion
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const layers = [...document.querySelectorAll("[data-depth]")];
  let queued = false;
  const move = () => {
    queued = false;
    layers.forEach((el) => {
      const box = el.parentElement.getBoundingClientRect();
      if (box.bottom < -200 || box.top > innerHeight + 200) return;
      el.style.transform = `translate3d(0, ${(Math.min(0, box.top) * -el.dataset.depth).toFixed(1)}px, 0)`;
    });
  };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(move); } }, { passive: true });
}
