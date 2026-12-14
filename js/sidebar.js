document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.getElementById("sidebar");
  const toggleBtn = document.getElementById("toggleSidebar");

  // 1. Main Sidebar Collapse / Expand State
  if (sidebar && toggleBtn) {
    if (sessionStorage.getItem("sidebarCollapsed") === "true") {
      sidebar.classList.add("collapsed");
    }

    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("collapsed");
      const isCollapsed = sidebar.classList.contains("collapsed");
      sessionStorage.setItem("sidebarCollapsed", isCollapsed);
    });
  }

  // 2. Automatically Highlight Current Page Link Based on URL
  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  const allNavLinks = document.querySelectorAll(".sidebar-nav a");

  allNavLinks.forEach((link) => {
    const linkFile = link.getAttribute("href").split("/").pop();
    if (linkFile === currentFile) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // 3. Remember Which Dropdowns Were Open Across Page Loads
  const savedMenus = JSON.parse(sessionStorage.getItem("openSidebarMenus") || "[]");
  const openSet = new Set(savedMenus);

  function saveOpenMenus() {
    sessionStorage.setItem("openSidebarMenus", JSON.stringify([...openSet]));
  }

  // Helper to wire up both Top-Level (.arrow-btn) and Nested (.dropdown-btn) menus
  function setupMenu(btn, menuKey, container, list) {
    if (!list) return;

    // Auto-open if this menu was previously left open OR contains the active page
    const hasActiveLink =
      (container && container.querySelector("a.active")) ||
      list.querySelector("a.active");

    if (openSet.has(menuKey) || hasActiveLink) {
      btn.classList.add("open");
      list.classList.add("open");
      openSet.add(menuKey);
      saveOpenMenus();
    }

    // Toggle open/closed on click and save state
    btn.addEventListener("click", () => {
      const isNowOpen = btn.classList.toggle("open");
      list.classList.toggle("open", isNowOpen);

      if (isNowOpen) {
        openSet.add(menuKey);
      } else {
        openSet.delete(menuKey);
      }
      saveOpenMenus();
    });
  }

  // Wire Top-Level Split Arrow Buttons (Math, Electrical Engineering, Computer Science)
  document.querySelectorAll(".arrow-btn").forEach((btn, index) => {
    const navRow = btn.parentElement;
    const list = navRow ? navRow.nextElementSibling : null;
    const label = navRow ? navRow.textContent.trim() : `top-${index}`;
    setupMenu(btn, `top:${label}`, navRow, list);
  });

  // Wire Nested Course Sub-Dropdown Buttons (Recursion & Fractals, MATH 241, etc.)
  document.querySelectorAll(".arrow-btn").forEach((btn, index) => {
      const navRow = btn.parentElement;
      const list = navRow ? navRow.nextElementSibling : null;
      const label = navRow ? navRow.textContent.trim() : `top-${index}`;
      setupMenu(btn, `top:${label}`, navRow, list);
  });
  
  // Automatically Append Site Footer with Bug Report Link
   const mainWrapper = document.querySelector(".main-wrapper");
   if (mainWrapper && !document.querySelector(".site-footer")) {
     const BUG_FORM_URL = "https://forms.gle/tNrdeexEYPudwyGC9";

     const footer = document.createElement("footer");
     footer.className = "site-footer";
     footer.innerHTML = `
       <span>© 2026 Josephine Fields • Josephine's Math &amp; EE Lab</span>
       <span>Spot an issue? <a href="${BUG_FORM_URL}" target="_blank" rel="noopener noreferrer">Report a Bug →</a></span>
     `;
     mainWrapper.appendChild(footer);
   }

});

