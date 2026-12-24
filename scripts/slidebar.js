const slidebar = document.getElementById("slidebar");
const toggleBtn = document.getElementById("toggle-btn");
const transactionsItem = document.getElementById("transactions-item");
const transactionsBtn = document.getElementById("transactions-btn");
const openButton = document.getElementById("btn");
const colorSection = document.getElementById("selection-button");
toggleBtn.addEventListener("click", () => {
  slidebar.classList.toggle("open");
});
colorSection.addEventListener("click",() => {
  openButton.classList.toggle("open");
});

transactionsBtn.addEventListener("click", () => {
  if (!slidebar.classList.contains("open")) {
    slidebar.classList.add("open");
    transactionsItem.classList.add("expanded");
  } else {
    transactionsItem.classList.toggle("expanded");
  }
});