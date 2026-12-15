document.addEventListener("DOMContentLoaded", () => {
  // 1. Auto-detect folder depth from <script src="...js/sidebar.js">
  const sidebarScript = document.querySelector('script[src*="sidebar.js"]');
  const scriptSrc = sidebarScript ? sidebarScript.getAttribute("src") : "js/sidebar.js";
  const rootPrefix = scriptSrc.replace(/js\/sidebar\.js.*$/, "");

  // 2. Exact Site Map Matching Your Folder Tree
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
          children: [
            // Add MATH 241 sub-pages here later, e.g.:
            // { title: "3D Vectors & Dot Product", href: "pages/math/math241/vector-fields.html", children: [] }
          ]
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
              children: [
                // Add DC pages inside pages/ee/elct-review/dc-circuits-review/ here later:
                // { title: "Voltage Dividers", href: "pages/ee/elct-review/dc-circuits-review/voltage-dividers.html", children: [] }
              ]
            },
            {
              title: "AC Circuits Review",
              href: "pages/ee/elct-review/ac-circuits-review.html",
              children: [
                // Add AC pages inside pages/ee/elct-review/ac-circuits-review/ here later:
                // { title: "Sinusoids & RMS", href: "pages/ee/elct-review/ac-circuits-review/sinusoids.html", children: [] }
              ]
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

  // 3. Build Multi-Level Sidebar Automatically
  const sidebar = document.getElementById("sidebar");
  const currentPath = window.location.pathname;

  function renderNodes(nodes, depth = 0) {
    return nodes
      .map((node) => {
        const fullHref = `${rootPrefix}${node.href}`;
        const hasChildren = node.children && node.children.length > 0;
        const isActive = currentPath.endsWith(`/${node.href}`) || currentPath.endsWith(node.href);

        // Top-level items (Math, EE, CS) vs. nested items
        const isTop = depth === 0;
        const groupClass = isTop ? "nav-group" : "nav-group sub-group";
        const rowClass = isTop ? "nav-row" : "nav-row sub-row";
        const linkClass = `nav-header-link${isTop ? "" : " sub-link"}${isActive ? " active" : ""}`;

        // Any item WITH lower-level pages gets a clickable link + dropdown arrow
        if (hasChildren) {
          return `
            <div class="${groupClass}">
              <div class="${rowClass}">
                <a href="${fullHref}" class="${linkClass}">${node.title}</a>
                <button class="arrow-btn" type="button" aria-label="Toggle ${node.title} Menu">
                  <span class="arrow">▸</span>
                </button>
              </div>
              <ul class="dropdown-list">
                ${node.children.map((child) => `<li>${renderNodes([child], depth + 1)}</li>`).join("")}
              </ul>
            </div>
          `;
        }

        // Items WITHOUT lower-level pages yet render as clean clickable links
        if (isTop) {
          return `
            <div class="${groupClass}">
              <div class="${rowClass}">
                <a href="${fullHref}" class="${linkClass}">${node.title}</a>
              </div>
            </div>
          `;
        }

        return `<a href="${fullHref}" class="${isActive ? "active" : ""}">${node.title}</a>`;
      })
      .join("");
  }

  if (sidebar) {
    sidebar.innerHTML = `
      <div class="sidebar-header">
        <a href="${rootPrefix}index.html">Josephine's Math &amp; EE Lab</a>
        <p>Interactive Visualizations</p>
      </div>
      <nav class="sidebar-nav">
        ${renderNodes(NAV_TREE)}
      </nav>
    `;
  }

  // 4. Main Sidebar Collapse / Expand (Session-Scoped)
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

  document.querySelectorAll(".arrow-btn").forEach((btn, index) => {
    const navRow = btn.parentElement;
    const list = navRow ? navRow.nextElementSibling : null;
    if (!list) return;

    const menuKey = navRow.querySelector("a")?.getAttribute("href") || `menu-${index}`;
    const hasActiveLink = navRow.querySelector("a.active") || list.querySelector("a.active");

    if (openSet.has(menuKey) || hasActiveLink) {
      btn.classList.add("open");
      list.classList.add("open");
      openSet.add(menuKey);
      saveOpenMenus();
    }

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

  // 6. Auto-Inject Site Footer with Bug Report Link
  const mainWrapper = document.querySelector(".main-wrapper");
  if (mainWrapper && !document.querySelector(".site-footer")) {
    const BUG_FORM_URL = "https://forms.gle"; // Replace with your Google Form URL
    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML = `
      <span>© 2026 Josephine Fields • Josephine's Math &amp; EE Lab</span>
      <span>Spot a typo or bug? <a href="${BUG_FORM_URL}" target="_blank" rel="noopener noreferrer">Report a Bug →</a></span>
    `;
    mainWrapper.appendChild(footer);
  }
});

