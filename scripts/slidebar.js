const slidebar = document.getElementById("slidebar");
const toggleBtn = document.getElementById("toggle-btn");
toggleBtn.addEventListener("click", () => {
  slidebar.classList.toggle("open");
});