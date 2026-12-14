document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.getElementById("sidebar");
  const toggleBtn = document.getElementById("toggleSidebar");

  // 1. Main Sidebar Collapse / Expand
  if (sidebar && toggleBtn) {
    if (localStorage.getItem("sidebarCollapsed") === "true") {
      sidebar.classList.add("collapsed");
    }

    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("collapsed");
      const isCollapsed = sidebar.classList.contains("collapsed");
      localStorage.setItem("sidebarCollapsed", isCollapsed);
    });
  }

  // 2. Top-Level Split Arrow Buttons (for Math / EE / CS headers)
  const arrowBtns = document.querySelectorAll(".arrow-btn");

  arrowBtns.forEach((btn) => {
    const navRow = btn.parentElement;
    const list = navRow ? navRow.nextElementSibling : null;
    if (!list) return;

    // Auto-open if this section's overview link OR any child page is active
    if (navRow.querySelector("a.active") || list.querySelector("a.active")) {
      btn.classList.add("open");
      list.classList.add("open");
    }

    btn.addEventListener("click", () => {
      btn.classList.toggle("open");
      list.classList.toggle("open");
    });
  });

  // 3. Nested Course Sub-Dropdown Buttons
  const subBtns = document.querySelectorAll(".dropdown-btn");

  subBtns.forEach((btn) => {
    const list = btn.nextElementSibling;
    if (!list) return;

    if (list.querySelector("a.active")) {
      btn.classList.add("open");
      list.classList.add("open");
    }

    btn.addEventListener("click", () => {
      btn.classList.toggle("open");
      list.classList.toggle("open");
    });
  });
});