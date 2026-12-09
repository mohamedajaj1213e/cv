const root = document.documentElement;
const btn = document.getElementById("mode");

function setMode(mode) {
  root.dataset.theme = mode;
  btn.textContent = mode === "dark" ? "الوضع النهاري" : "الوضع الليلي";
  try { localStorage.setItem("theme", mode); } catch (e) {}
}

setMode(root.dataset.theme === "dark" ? "dark" : "light");

btn.addEventListener("click", () => {
  setMode(root.dataset.theme === "dark" ? "light" : "dark");
});

document.getElementById("printCv")?.addEventListener("click", () => window.print());
