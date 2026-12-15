document.addEventListener("DOMContentLoaded", () => {
  // 1. Auto-detect folder depth
  const sidebarScript = document.querySelector('script[src*="sidebar.js"]');
  const scriptSrc = sidebarScript ? sidebarScript.getAttribute("src") : "js/sidebar.js";
  const rootPrefix = scriptSrc.replace(/js\/sidebar\.js.*$/, "");

  // 2. Complete Site Map (Includes all 11 DC & 9 AC pages)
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
              children: [
                {
                  title: "Voltage, Current & Resistance",
                  href: "pages/ee/elct-review/dc-circuits-review/voltage-current-resistance.html",
                  children: []
                },
                {
                  title: "Power & Energy",
                  href: "pages/ee/elct-review/dc-circuits-review/power-energy.html",
                  children: []
                },
                {
                  title: "KCL & KVL",
                  href: "pages/ee/elct-review/dc-circuits-review/kcl-kvl.html",
                  children: []
                },
                {
                  title: "Voltage Dividers & Loading",
                  href: "pages/ee/elct-review/dc-circuits-review/voltage-dividers-loading.html",
                  children: []
                },
                {
                  title: "Current Dividers",
                  href: "pages/ee/elct-review/dc-circuits-review/current-dividers.html",
                  children: []
                },
                {
                  title: "Node-Voltage & Mesh Analysis",
                  href: "pages/ee/elct-review/dc-circuits-review/node-voltage-mesh-analysis.html",
                  children: []
                },
                {
                  title: "Dependent Sources & Impedance",
                  href: "pages/ee/elct-review/dc-circuits-review/dependent-sources-impedance.html",
                  children: []
                },
                {
                  title: "Thévenin & Norton Equivalents",
                  href: "pages/ee/elct-review/dc-circuits-review/thevenin-nortan-equivalents.html",
                  children: []
                },
                {
                  title: "Capacitors & Inductors",
                  href: "pages/ee/elct-review/dc-circuits-review/capacitors-inductors.html",
                  children: []
                },
                {
                  title: "RC & RL Step Response",
                  href: "pages/ee/elct-review/dc-circuits-review/rc-rl-transient-step-response.html",
                  children: []
                },
                {
                  title: "Impedance & Reactance",
                  href: "pages/ee/elct-review/dc-circuits-review/impedance-reactance.html",
                  children: []
                }
              ]
            },
            {
              title: "AC Circuits Review",
              href: "pages/ee/elct-review/ac-circuits-review.html",
              children: [
                {
                  title: "Sinusoids, Phase & RMS",
                  href: "pages/ee/elct-review/ac-circuits-review/sinusoids-amplitude-phase-rms.html",
                  children: []
                },
                {
                  title: "Phasors & Complex Impedance",
                  href: "pages/ee/elct-review/ac-circuits-review/phasors-complex-impedance.html",
                  children: []
                },
                {
                  title: "AC Circuit Analysis",
                  href: "pages/ee/elct-review/ac-circuits-review/ac-circuit-analysis.html",
                  children: []
                },
                {
                  title: "Passive RC & RL Filters",
                  href: "pages/ee/elct-review/ac-circuits-review/passive-rc-rl-filters.html",
                  children: []
                },
                {
                  title: "Bode Plots (Magnitude & Phase)",
                  href: "pages/ee/elct-review/ac-circuits-review/bode-plots.html",
                  children: []
                },
                {
                  title: "RLC Resonance & Quality Factor",
                  href: "pages/ee/elct-review/ac-circuits-review/rlc-circuits-resonance-quality-factor.html",
                  children: []
                },
                {
                  title: "AC Power & Power Factor",
                  href: "pages/ee/elct-review/ac-circuits-review/ac-power-power-factor-max-power-transfer.html",
                  children: []
                },
                {
                  title: "Coupled Circuits & Transformers",
                  href: "pages/ee/elct-review/ac-circuits-review/magnetically-coupled-circuits-transformers.html",
                  children: []
                },
                {
                  title: "Rectifiers & Ripple Filtering",
                  href: "pages/ee/elct-review/ac-circuits-review/power-supplies-rectifiers-ripple-filtering.html",
                  children: []
                }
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
                <a href="${fullHref}" class="${linkClass}" data-title="${node.title}" data-page-path="${node.href}">${node.title}</a>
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
                <a href="${fullHref}" class="${linkClass}" data-title="${node.title}" data-page-path="${node.href}">${node.title}</a>
              </div>
            </div>
          `;
        }

        return `<a href="${fullHref}" class="${isActive ? "active" : ""}" data-title="${node.title}" data-page-path="${node.href}">${node.title}</a>`;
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
        <input type="text" id="sidebarSearchInput" placeholder="Search all pages & topics..." autocomplete="off" />
        <button type="button" id="clearSearchBtn" class="clear-search" title="Clear search">✕</button>
      </div>
      <nav class="sidebar-nav" id="sidebarNav">
        ${renderNodes(NAV_TREE)}
      </nav>
      <p id="noResultsMsg" class="no-results" style="display: none;">No matching pages or text found.</p>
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

        const menuKey = navRow.querySelector("a")?.getAttribute("data-page-path") || `menu-${index}`;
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

      const menuKey = navRow.querySelector("a")?.getAttribute("data-page-path") || `menu-${index}`;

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

    // 6. Index All Page Contents for Full-Text Search (Cached per Session)
    const pageTextIndex = JSON.parse(sessionStorage.getItem("sitePageTextIndex") || "{}");

    function collectAllPaths(nodes, list = []) {
      nodes.forEach((n) => {
        if (n.href) list.push(n.href);
        if (n.children && n.children.length > 0) collectAllPaths(n.children, list);
      });
      return list;
    }

    async function buildSearchIndex() {
      if (!window.location.protocol.startsWith("http")) return;

      const allPaths = collectAllPaths(NAV_TREE);
      let updated = false;

      await Promise.all(
        allPaths.map(async (relPath) => {
          if (pageTextIndex[relPath]) return;
          try {
            const response = await fetch(`${rootPrefix}${relPath}`);
            if (!response.ok) return;
            const html = await response.text();
            const doc = new DOMParser().parseFromString(html, "text/html");
            const mainEl = doc.querySelector("main") || doc.body;
            pageTextIndex[relPath] = mainEl.textContent.replace(/\s+/g, " ").trim();
            updated = true;
          } catch (err) {
            // Ignore individual fetch errors silently
          }
        })
      );

      if (updated) {
        sessionStorage.setItem("sitePageTextIndex", JSON.stringify(pageTextIndex));
      }
    }

    const currentMain = document.querySelector("main");
    const activeLink = document.querySelector("#sidebarNav a.active");
    if (currentMain && activeLink) {
      const activeRelPath = activeLink.getAttribute("data-page-path");
      if (activeRelPath) {
        pageTextIndex[activeRelPath] = currentMain.textContent.replace(/\s+/g, " ").trim();
      }
    }

    buildSearchIndex();

    // 7. Live Full-Site Ctrl+F Search Filter
    const searchInput = document.getElementById("sidebarSearchInput");
    const clearSearchBtn = document.getElementById("clearSearchBtn");
    const noResultsMsg = document.getElementById("noResultsMsg");

    function escapeRegExp(str) {
      return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }

    if (searchInput) {
      searchInput.addEventListener("input", async () => {
        const query = searchInput.value.trim();
        const lowerQuery = query.toLowerCase();
        clearSearchBtn.style.display = query ? "block" : "none";

        const allLinks = document.querySelectorAll("#sidebarNav a[data-title]");
        const allItems = document.querySelectorAll("#sidebarNav [data-nav-item]");

        if (!query) {
          allLinks.forEach((link) => {
            const title = link.getAttribute("data-title");
            const pagePath = link.getAttribute("data-page-path");
            link.innerHTML = title;
            link.setAttribute("href", `${rootPrefix}${pagePath}`);
          });
          allItems.forEach((item) => {
            item.style.display = "";
          });
          noResultsMsg.style.display = "none";
          restoreSessionMenus();
          return;
        }

        if (Object.keys(pageTextIndex).length <= 1) {
          await buildSearchIndex();
        }

        allItems.forEach((item) => {
          item.style.display = "none";
        });

        let matchCount = 0;
        const regex = new RegExp(`(${escapeRegExp(query)})`, "gi");

        allLinks.forEach((link) => {
          const originalTitle = link.getAttribute("data-title");
          const pagePath = link.getAttribute("data-page-path");
          const bodyText = pageTextIndex[pagePath] || "";

          const titleMatches = originalTitle.toLowerCase().includes(lowerQuery);
          const contentMatches = bodyText.toLowerCase().includes(lowerQuery);

          if (titleMatches || contentMatches) {
            matchCount++;

            let labelHtml = titleMatches
              ? originalTitle.replace(regex, `<mark class="search-mark">$1</mark>`)
              : originalTitle;

            if (contentMatches && !titleMatches) {
              labelHtml += ` <span class="content-match-badge">in page</span>`;
            }

            link.innerHTML = labelHtml;
            link.setAttribute("href", `${rootPrefix}${pagePath}?q=${encodeURIComponent(query)}`);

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
            link.setAttribute("href", `${rootPrefix}${pagePath}`);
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

    // 8. Highlight Searched Word Inside Main Content When Arriving From Search (?q=...)
    const urlParams = new URLSearchParams(window.location.search);
    const highlightTerm = urlParams.get("q");
    if (highlightTerm && currentMain) {
      const walker = document.createTreeWalker(currentMain, NodeFilter.SHOW_TEXT, null);
      const textNodes = [];
      let node;
      while ((node = walker.nextNode())) {
        if (node.parentElement && !["SCRIPT", "STYLE"].includes(node.parentElement.tagName)) {
          textNodes.push(node);
        }
      }

      const regex = new RegExp(`(${escapeRegExp(highlightTerm)})`, "gi");
      let firstMatchEl = null;

      textNodes.forEach((textNode) => {
        if (regex.test(textNode.nodeValue)) {
          const span = document.createElement("span");
          span.innerHTML = textNode.nodeValue.replace(regex, `<mark class="page-search-mark">$1</mark>`);
          textNode.parentNode.replaceChild(span, textNode);
          if (!firstMatchEl) {
            firstMatchEl = span.querySelector(".page-search-mark");
          }
        }
      });

      if (firstMatchEl) {
        firstMatchEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }

    // 9. Auto-Inject Site Footer
    const mainWrapper = document.querySelector(".main-wrapper");
    if (mainWrapper && !document.querySelector(".site-footer")) {
      const BUG_FORM_URL = "https://forms.gle/rYGKTF2dfpdTroAc6";
      const footer = document.createElement("footer");
      footer.className = "site-footer";
      footer.innerHTML = `
        <span>© 2026 Josephine Fields • Josephine's Math &amp; EE Lab</span>
        <span>Spot an issue? <a href="${BUG_FORM_URL}" target="_blank" rel="noopener noreferrer">Report a Bug →</a></span>
      `;
      mainWrapper.appendChild(footer);
    }
  });