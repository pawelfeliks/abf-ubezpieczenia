// Podświetla dzisiejszy wiersz godzin (czas polski) i zamyka menu po wyborze, kliknięciu obok, wyjściu klawiszem Tab albo Escape.
const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const today = names.indexOf(new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "Europe/Warsaw" }).format(new Date()));
document.querySelectorAll("[data-days]").forEach((row) => {
  if (row.dataset.days.split(",").includes(String(today))) row.classList.add("today");
});
const menus = document.querySelectorAll(".menu, .drop");
document.addEventListener("click", (e) => {
  menus.forEach((m) => { if (!m.contains(e.target) || e.target.closest("a")) m.open = false; });
});
document.addEventListener("focusin", (e) => {
  menus.forEach((m) => { if (!m.contains(e.target)) m.open = false; });
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  menus.forEach((m) => { if (m.open) { m.open = false; m.querySelector("summary").focus(); } });
});
