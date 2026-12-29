function formatLocalDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
function initDatePicker() {
  const picker = document.getElementById("date-picker");
  if (!picker) return;
  const todayStr = formatLocalDate(new Date());
  picker.value = todayStr;
  picker.max = todayStr;
  function shiftDays(days) {
    const baseDate = picker.value || todayStr;
    const d = new Date(baseDate + "T00:00:00");
    d.setDate(d.getDate() + days);
    const nextStr = formatLocalDate(d);

    if (nextStr <= picker.max) {
      picker.value = nextStr;
      picker.dispatchEvent(new Event("change"));
    }
  }
  function shiftMonths(months) {
    const baseDate = picker.value || todayStr;
    const d = new Date(baseDate + "T00:00:00");
    const targetDay = d.getDate();
    d.setDate(1);
    d.setMonth(d.getMonth() + months);
    const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(targetDay, lastDay));
    const nextStr = formatLocalDate(d);
    const clampedStr = nextStr > picker.max ? picker.max : nextStr;
    if (clampedStr !== picker.value) {
      picker.value = clampedStr;
      picker.dispatchEvent(new Event("change"));
    }
  }
  const prevDayBtn = document.getElementById("prev-day");
  const nextDayBtn = document.getElementById("next-day");
  const prevMonthBtn = document.getElementById("prev-month");
  const todayBtn = document.getElementById("today-btn");
  if (prevDayBtn) prevDayBtn.onclick = () => shiftDays(-1);
  if (nextDayBtn) nextDayBtn.onclick = () => shiftDays(1);
  if (prevMonthBtn) prevMonthBtn.onclick = () => shiftMonths(-1);
  if (todayBtn) {
    todayBtn.onclick = () => {
      if (picker.value !== picker.max) {
        picker.value = picker.max;
        picker.dispatchEvent(new Event("change"));
      }
    };
  }
  picker.addEventListener("change", () => {
    console.log("Selected date:", picker.value);
  }); 
}
const STORAGE_KEY = "budgetItems";
const customClass = ["style-1", "style-2", "style-3", "style-4", "style-5", "style-6"];
let items = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let count = items.length;
function renderItem(item) {
  const container = document.getElementById("budget-fillers");
  if (!container) return;
  const newDiv = document.createElement("div");
  newDiv.textContent = item.text;
  newDiv.id = item.id;
  newDiv.classList.add("box", item.className);
  container.appendChild(newDiv);
}
function renderAllItems() {
  const container = document.getElementById("budget-fillers");
  if (!container) return;
  container.innerHTML = "";
  items.forEach(renderItem);
  container.dataset.loaded = "true"; 
}
function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}
function initApp() {
  try {
    if (typeof initDatePicker === "function") {
      initDatePicker();
    }
  } catch (err) {
    console.error("initDatePicker error:", err);
  }
  renderAllItems();
  const observer = new MutationObserver(() => {
    const container = document.getElementById("budget-fillers");
    if (container && !container.dataset.loaded) {
      renderAllItems();
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
document.addEventListener("click", (e) => {
  const addExpenses = e.target.closest("#add-budget-button");
  if (!addExpenses) return;
  count++;
  const assignedClass = customClass[(count - 1) % customClass.length];
  const newItem = {
    id: `Item-${count}`,
    text: `Item #${count}`,
    className: assignedClass
  };
  items.push(newItem);
  saveItems();
  renderItem(newItem);
});