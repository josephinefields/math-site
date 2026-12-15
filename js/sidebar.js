document.addEventListener("DOMContentLoaded", () => {
  // 1. Auto-detect folder depth
  const sidebarScript = document.querySelector('script[src*="sidebar.js"]');
  const scriptSrc = sidebarScript ? sidebarScript.getAttribute("src") : "js/sidebar.js";
  const rootPrefix = scriptSrc.replace(/js\/sidebar\.js.*$/, "");

  // 2. Site Map
  const NAV_TREE = [
    {
      title: "Math",
      href: "pages/math/math.html",
      isTopLevel: true,
      children: [
        {
          title: "Recursion & Fractals",
          href: "pages/math/recursion-fractals/recursion-fractals.html",
          children: [
            {
              title: "Sierpinski Triangle",
              href: "pages/math/recursion-fractals/sierpinski.html",
              children: []
            }
          ]
        },
        {
          title: "MATH 241 (Vector Calculus)",
          href: "pages/math/math241/math241.html",
          children: []
        },
        {
          title: "STAT 509 (Statistics For Engineers)",
          href: "pages/math/stat509/stat509.html",
          children: []
        }
      ]
    },
    {
      title: "Electrical Engineering",
      href: "pages/ee/ee.html",
      isTopLevel: true,
      children: [
        {
          title: "ELCT Review",
          href: "pages/ee/elct-review/elct-review.html",
          children: [
            {
              title: "DC Circuits Review",
              href: "pages/ee/elct-review/dc-circuits-review.html",
              children: []
            },
            {
              title: "AC Circuits Review",
              href: "pages/ee/elct-review/ac-circuits-review.html",
              children: []
            }
          ]
        },
        {
          title: "ELCT 222 (Signals & Systems)",
          href: "pages/ee/elct222/elct222.html",
          children: []
        },
        {
          title: "ELCT 363 (Intro to Microelectronics)",
          href: "pages/ee/elct363/elct363.html",
          children: []
        }
      ]
    },
    {
      title: "Computer Science",
      href: "pages/cs/cs.html",
      isTopLevel: true,
      children: [
        {
          title: "CSCE 212 (Intro to Computer Architecture)",
          href: "pages/cs/csce212/csce212.html",
          children: []
        }
      ]
    }
  ];

  // 3. Render Sidebar with Search Input
  const sidebar = document.getElementById("sidebar");
  const currentPath = window.location.pathname;

  function renderNodes(nodes, depth = 0) {
    return nodes
      .map((node) => {
        const fullHref = `${rootPrefix}${node.href}`;
        const hasChildren = node.children && node.children.length > 0;
        const isActive = currentPath.endsWith(`/${node.href}`) || currentPath.endsWith(node.href);

        const isTop = depth === 0;
        const groupClass = isTop ? "nav-group" : "nav-group sub-group";
        const rowClass = isTop ? "nav-row" : "nav-row sub-row";
        const linkClass = `nav-header-link${isTop ? "" : " sub-link"}${isActive ? " active" : ""}`;

        if (hasChildren) {
          return `
            <div class="${groupClass}" data-nav-item>
              <div class="${rowClass}">
                <a href="${fullHref}" class="${linkClass}" data-title="${node.title}">${node.title}</a>
                <button class="arrow-btn" type="button" aria-label="Toggle ${node.title} Menu">
                  <span class="arrow">▸</span>
                </button>
              </div>
              <ul class="dropdown-list">
                ${node.children.map((child) => `<li data-nav-item>${renderNodes([child], depth + 1)}</li>`).join("")}
              </ul>
            </div>
          `;
        }

        if (isTop) {
          return `
            <div class="${groupClass}" data-nav-item>
              <div class="${rowClass}">
                <a href="${fullHref}" class="${linkClass}" data-title="${node.title}">${node.title}</a>
              </div>
            </div>
          `;
        }

        return `<a href="${fullHref}" class="${isActive ? "active" : ""}" data-title="${node.title}">${node.title}</a>`;
      })
      .join("");
  }

  if (sidebar) {
    sidebar.innerHTML = `
      <div class="sidebar-header">
        <a href="${rootPrefix}index.html">Josephine's Math &amp; EE Lab</a>
        <p>Interactive Visualizations</p>
      </div>
      <div class="sidebar-search">
        <input type="text" id="sidebarSearchInput" placeholder="Search topics (Ctrl+F style)..." autocomplete="off" />
        <button type="button" id="clearSearchBtn" class="clear-search" title="Clear search">✕</button>
      </div>
      <nav class="sidebar-nav" id="sidebarNav">
        ${renderNodes(NAV_TREE)}
      </nav>
      <p id="noResultsMsg" class="no-results" style="display: none;">No matching topics found.</p>
    `;
  }

  // 4. Main Sidebar Collapse / Expand
  const toggleBtn = document.getElementById("toggleSidebar");
  if (sidebar && toggleBtn) {
    if (sessionStorage.getItem("sidebarCollapsed") === "true") {
      sidebar.classList.add("collapsed");
    }

    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("collapsed");
      sessionStorage.setItem("sidebarCollapsed", sidebar.classList.contains("collapsed"));
    });
  }

  // 5. Dropdown Toggles & Session Memory
  const savedMenus = JSON.parse(sessionStorage.getItem("openSidebarMenus") || "[]");
  const openSet = new Set(savedMenus);

  function saveOpenMenus() {
    sessionStorage.setItem("openSidebarMenus", JSON.stringify([...openSet]));
  }

  function restoreSessionMenus() {
    document.querySelectorAll(".arrow-btn").forEach((btn, index) => {
      const navRow = btn.parentElement;
      const list = navRow ? navRow.nextElementSibling : null;
      if (!list) return;

      const menuKey = navRow.querySelector("a")?.getAttribute("href") || `menu-${index}`;
      const hasActiveLink = navRow.querySelector("a.active") || list.querySelector("a.active");

      const shouldOpen = openSet.has(menuKey) || hasActiveLink;
      btn.classList.toggle("open", !!shouldOpen);
      list.classList.toggle("open", !!shouldOpen);
      if (shouldOpen) {
        openSet.add(menuKey);
      }
    });
    saveOpenMenus();
  }

  document.querySelectorAll(".arrow-btn").forEach((btn, index) => {
    const navRow = btn.parentElement;
    const list = navRow ? navRow.nextElementSibling : null;
    if (!list) return;

    const menuKey = navRow.querySelector("a")?.getAttribute("href") || `menu-${index}`;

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
  });

  restoreSessionMenus();

  // 6. Live Ctrl+F Style Search Filter
  const searchInput = document.getElementById("sidebarSearchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const noResultsMsg = document.getElementById("noResultsMsg");

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.trim();
      const lowerQuery = query.toLowerCase();
      clearSearchBtn.style.display = query ? "block" : "none";

      const allLinks = document.querySelectorAll("#sidebarNav a[data-title]");
      const allItems = document.querySelectorAll("#sidebarNav [data-nav-item]");

      if (!query) {
        allLinks.forEach((link) => {
          link.innerHTML = link.getAttribute("data-title");
        });
        allItems.forEach((item) => {
          item.style.display = "";
        });
        noResultsMsg.style.display = "none";
        restoreSessionMenus();
        return;
      }

      allItems.forEach((item) => {
        item.style.display = "none";
      });

      let matchCount = 0;
      const regex = new RegExp(`(${escapeRegExp(query)})`, "gi");

      allLinks.forEach((link) => {
        const originalTitle = link.getAttribute("data-title");
        if (originalTitle.toLowerCase().includes(lowerQuery)) {
          matchCount++;
          link.innerHTML = originalTitle.replace(regex, `<mark class="search-mark">$1</mark>`);

          let parent = link.parentElement;
          while (parent && parent.id !== "sidebarNav") {
            if (parent.hasAttribute("data-nav-item")) {
              parent.style.display = "";
            }
            if (parent.classList.contains("dropdown-list")) {
              parent.classList.add("open");
              const prevRow = parent.previousElementSibling;
              const arrowBtn = prevRow ? prevRow.querySelector(".arrow-btn") : null;
              if (arrowBtn) arrowBtn.classList.add("open");
            }
            parent = parent.parentElement;
          }
        } else {
          link.innerHTML = originalTitle;
        }
      });

      noResultsMsg.style.display = matchCount === 0 ? "block" : "none";
    });

    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      searchInput.dispatchEvent(new Event("input"));
      searchInput.focus();
    });
  }

  // 7. Auto-Inject Site Footer
  const mainWrapper = document.querySelector(".main-wrapper");
  if (mainWrapper && !document.querySelector(".site-footer")) {
    const BUG_FORM_URL = "https://forms.gle/yg96Gfj4rpz6yGvq7";
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `
      <span>© 2026 Josephine Fields • Josephine's Math &amp; EE Lab</span>
      <span>Spot an issue? <a href="${BUG_FORM_URL}" target="_blank" rel="noopener noreferrer">Report a Bug →</a></span>
    `;
    mainWrapper.appendChild(footer);
  }
});
