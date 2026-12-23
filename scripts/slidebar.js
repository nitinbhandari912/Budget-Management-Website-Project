const slidebar = document.getElementById("slidebar");
const toggleBtn = document.getElementById("toggle-btn");
const transactionsItem = document.getElementById("transactions-item");
const transactionsBtn = document.getElementById("transactions-btn");

toggleBtn.addEventListener("click", () => {
  slidebar.classList.toggle("open");
});

transactionsBtn.addEventListener("click", () => {
  if (!slidebar.classList.contains("open")) {
    slidebar.classList.add("open");
    transactionsItem.classList.add("expanded");
  } else {
    transactionsItem.classList.toggle("expanded");
  }
});