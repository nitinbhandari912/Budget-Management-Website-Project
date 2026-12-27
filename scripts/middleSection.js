async function loadPage(filePath) {
  if (!filePath) return;
  const contentArea = document.getElementById("dashboard-section");
  if (!contentArea) return;

  try {
    const response = await fetch(filePath);
    if (!response.ok) {
      throw new Error("Page not found");
    }
    const html = await response.text();
    contentArea.innerHTML = html;
    initDatePicker();
  } catch (error) {
    contentArea.innerHTML = `<p style="color: red;">Error loading page: ${error.message}</p>`;
  }
}