const contentArea = document.getElementById("dashboard-section");
async function loadPage(filePath) {
  if (!filePath) return;
  try{
    const response = await fetch(filePath);
    if(!response.ok){
      throw new Error("Page not found"); 
    }
    const html = await response.text();
    contentArea.innerHTML =html;
  }
  catch (error){
    contentArea.innerHTML = `<p style="color: red;">Error loading page: ${error.message}</p>`;
  }
}