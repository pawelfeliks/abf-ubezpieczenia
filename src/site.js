// Podświetla dzisiejszy wiersz godzin (czas polski) i zamyka menu po wyborze.
const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const today = names.indexOf(new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "Europe/Warsaw" }).format(new Date()));
document.querySelectorAll("[data-days]").forEach((row) => {
  if (row.dataset.days.split(",").includes(String(today))) row.classList.add("today");
});
const menu = document.querySelector(".menu");
menu?.addEventListener("click", (e) => { if (e.target.closest("a")) menu.open = false; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu) menu.open = false; });
