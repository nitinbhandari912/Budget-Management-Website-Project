const slidebar = document.getElementById("slidebar");
const dashboardBtn = document.getElementById("toggle-btn");
const transactionsItem = document.getElementById("transactions-item");
const transactionsBtn = document.getElementById("transactions-btn");
const navButtons = [
  dashboardBtn,
  document.getElementById("account-toggle-btn"),
  document.getElementById("history-toggle-btn"),
  document.getElementById("integration-toggle-btn"),
  document.getElementById("reports-toggle-btn"),
  document.getElementById("cashflow-toggle-btn"),
  document.getElementById("budget-toggle-btn"),
  document.getElementById("investments-toggle-btn"),
];
function setActiveButton(selectedBtn) {
  navButtons.forEach((btn) => {
    if (btn) {
      btn.classList.remove("active");
    }
  });
  if (selectedBtn) {
    selectedBtn.classList.add("active");
  }
}
dashboardBtn.addEventListener("click", () => {
  const isSidebarOpen = slidebar.classList.contains("open");
  const isDashboardActive = dashboardBtn.classList.contains("active");

  if (isSidebarOpen && isDashboardActive) {
    slidebar.classList.remove("open");
    transactionsItem.classList.remove("expanded");
  } else {
    slidebar.classList.add("open");
    setActiveButton(dashboardBtn);
    loadPage(dashboardBtn.dataset.file);
  }
});
transactionsBtn.addEventListener("click", () => {
  if (!slidebar.classList.contains("open")) {
    slidebar.classList.add("open");
    transactionsItem.classList.add("expanded");
  } else {
    transactionsItem.classList.toggle("expanded");
  }
});
navButtons
  .filter((btn) => btn && btn !== dashboardBtn)
  .forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveButton(btn);
      loadPage(btn.dataset.file);
    });
  });
loadPage(dashboardBtn.dataset.file);
