const xsvg = document.getElementById("xsvg");
const humbergersvg = document.getElementById("humberger");
const sidebar = document.getElementById("sidebar");

humbergersvg.addEventListener("click", () => {
  sidebar.classList.remove("hidden-sidebar");
});

xsvg.addEventListener("click", () => {
  sidebar.classList.add("hidden-sidebar");
});
