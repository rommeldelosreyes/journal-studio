/**
 * JOURNAL STUDIO - SHARED ENGINE
 * Handles Vibe persistence, Google Font preloading before print,
 * Custom Theme banners & faint print-safe watermark backdrops,
 * Brother DCP-T730DW tray guide sync, and mobile A5 scaling.
 */
(function () {
  const PREFS_KEY = "journal_studio_vibe_prefs_v1";
  const CUSTOM_THEMES_KEY = "journal_studio_custom_themes_v1";
  const vibes = window.BUJO_VIBES;

  function loadPrefs() {
    try {
      return JSON.parse(localStorage.getItem(PREFS_KEY)) || {};
    } catch {
      return {};
    }
  }

  function savePrefs(prefs) {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  }

  function getAllThemes() {
    const builtIn = Array.isArray(vibes.themes) ? vibes.themes : [
      { id: "none", label: "None (Plain Paper)", headerUrl: "", backdropUrl: "", backdropPosition: "bottom right", backdropSize: "55%", backdropOpacity: 0 }
    ];
    let custom = [];
    try {
      custom = JSON.parse(localStorage.getItem(CUSTOM_THEMES_KEY)) || [];
    } catch {
      custom = [];
    }
    const mappedCustom = custom.map((t) => ({
      id: `custom-${t.id}`,
      label: `${t.label} (Saved)`,
      headerUrl: t.headerDataUrl || t.headerUrl || "",
      backdropUrl: t.bgDataUrl || t.backdropUrl || "",
      backdropPosition: t.backdropPosition || "bottom right",
      backdropSize: t.backdropSize || "55%",
      backdropOpacity: typeof t.backdropOpacity === "number" ? t.backdropOpacity : 0.08
    }));
    return [...builtIn, ...mappedCustom];
  }

  function ensureGoogleFont(fontObj) {
    if (!fontObj || !fontObj.googleUrl) return;
    const linkId = `gf-${fontObj.id}`;
    if (!document.getElementById(linkId)) {
      const link = document.createElement("link");
      link.id = linkId;
      link.rel = "stylesheet";
      link.href = fontObj.googleUrl;
      document.head.appendChild(link);
    }
  }

  function applyThemeToSheet(sheetEl, themeObj) {
    if (!sheetEl) return;

    let backdropEl = sheetEl.querySelector(":scope > .sheet-theme-backdrop");
    let bannerEl = sheetEl.querySelector(":scope > .sheet-theme-banner");

    if (!themeObj || themeObj.id === "none" || (!themeObj.headerUrl && !themeObj.backdropUrl)) {
      if (backdropEl) backdropEl.remove();
      if (bannerEl) bannerEl.remove();
      return;
    }

    // 1. Faint Watermark Backdrop (placed behind sheet content)
    if (themeObj.backdropUrl) {
      if (!backdropEl) {
        backdropEl = document.createElement("div");
        backdropEl.className = "sheet-theme-backdrop";
        sheetEl.prepend(backdropEl);
      }
      backdropEl.style.backgroundImage = `url('${themeObj.backdropUrl}')`;
      backdropEl.style.backgroundPosition = themeObj.backdropPosition || "bottom right";
      backdropEl.style.backgroundSize = `${themeObj.backdropSize || "55%"} auto`;
      backdropEl.style.opacity = themeObj.backdropOpacity ?? 0.08;
    } else if (backdropEl) {
      backdropEl.remove();
    }

    // 2. Optional Top Header Banner (placed right above .sheet-header)
    if (themeObj.headerUrl) {
      if (!bannerEl) {
        bannerEl = document.createElement("div");
        bannerEl.className = "sheet-theme-banner";
        const headerEl = sheetEl.querySelector(".sheet-header");
        if (headerEl) {
          sheetEl.insertBefore(bannerEl, headerEl);
        } else {
          sheetEl.appendChild(bannerEl);
        }
      }
      bannerEl.innerHTML = `<img src="${themeObj.headerUrl}" alt="${themeObj.label}">`;
    } else if (bannerEl) {
      bannerEl.remove();
    }
  }

  function applyVibeTokens(fontId, paletteId, doodleId, themeId, pageSide, evenMargins) {
    const fontObj = vibes.fonts.find((f) => f.id === fontId) || vibes.fonts[0];
    const palObj = vibes.palettes.find((p) => p.id === paletteId) || vibes.palettes[0];
    const doodleObj = vibes.doodles.find((d) => d.id === doodleId) || vibes.doodles[0];
    const allThemes = getAllThemes();
    const themeObj = allThemes.find((t) => t.id === themeId) || allThemes[0];

    ensureGoogleFont(fontObj);

    const root = document.documentElement;
    root.style.setProperty("--primary-ink", palObj.primaryInk);
    root.style.setProperty("--accent-ink", palObj.accentInk);
    root.style.setProperty("--tint-bg", palObj.tintBg);
    root.style.setProperty("--header-bg", palObj.headerBg);
    root.style.setProperty("--rule-line", palObj.ruleLine);

    root.style.setProperty("--header-font", fontObj.headerFont);
    root.style.setProperty("--body-font", fontObj.bodyFont);
    root.style.setProperty("--header-weight", fontObj.headerWeight);
    root.style.setProperty("--header-transform", fontObj.headerTransform);
    root.style.setProperty("--header-spacing", fontObj.headerSpacing);

    document.querySelectorAll("[data-doodle-slot='corner']").forEach((el) => {
      el.innerHTML = doodleObj.cornerSvg || "";
    });
    document.querySelectorAll("[data-doodle-slot='divider']").forEach((el) => {
      el.innerHTML = doodleObj.dividerSvg || "";
    });

    // Apply Theme Banner & Watermark to ALL .sheet elements on the page (supports 1-page & 2-page spreads)
    document.querySelectorAll(".sheet").forEach((s) => applyThemeToSheet(s, themeObj));

    const sheet = document.getElementById("sheet");
    if (sheet) {
      sheet.classList.remove("layout-left", "layout-right", "layout-even");
      if (evenMargins) {
        sheet.classList.add("layout-even");
      } else {
        sheet.classList.add(pageSide === "right" ? "layout-right" : "layout-left");
      }
    }

    window.dispatchEvent(
      new CustomEvent("bujo:vibechange", {
        detail: { font: fontObj, palette: palObj, doodle: doodleObj, theme: themeObj, pageSide, evenMargins }
      })
    );
  }

  function updatePreviewScale() {
    const viewport = document.getElementById("preview-viewport");
    const container = document.getElementById("preview-container");
    if (!viewport || !container) return;

    const naturalWidth = container.offsetWidth;
    const naturalHeight = container.offsetHeight;
    if (!naturalWidth || !naturalHeight) return;

    const maxAvailableWidth = Math.min(window.innerWidth - 20, 520);
    const scale = Math.min(0.88, maxAvailableWidth / naturalWidth);

    container.style.transform = `scale(${scale})`;
    viewport.style.width = `${Math.round(naturalWidth * scale)}px`;
    viewport.style.height = `${Math.round(naturalHeight * scale)}px`;
  }

  function initStudioShell(options = {}) {
    const prefs = loadPrefs();
    const defaultSide = options.defaultSide || prefs.pageSide || "left";

    const fontSelect = document.getElementById("font-select");
    const paletteSelect = document.getElementById("palette-select");
    const doodleSelect = document.getElementById("doodle-select");
    const sideSelect = document.getElementById("side-select");
    const printBtn = document.getElementById("print-btn");
    const trayToggleBtn = document.getElementById("tray-toggle-btn");
    const guideCard = document.getElementById("guide-card");

    const topbar = document.querySelector(".studio-topbar");
    let subbar = topbar ? topbar.querySelector(".template-subbar") : null;
    if (!subbar && topbar) {
      subbar = document.createElement("div");
      subbar.className = "template-subbar";
      topbar.appendChild(subbar);
    }

    // Auto-inject Theme dropdown into every template's sub-bar
    let themeSelect = document.getElementById("theme-select");
    if (!themeSelect && subbar) {
      const label = document.createElement("label");
      label.className = "theme-select-label";
      label.innerHTML = `Theme: <select id="theme-select" aria-label="Design Theme"></select>`;
      subbar.appendChild(label);
      themeSelect = label.querySelector("select");
    }

    if (themeSelect) {
      const allThemes = getAllThemes();
      themeSelect.innerHTML = "";
      allThemes.forEach((t) => {
        const opt = document.createElement("option");
        opt.value = t.id;
        opt.textContent = t.label;
        themeSelect.appendChild(opt);
      });
      themeSelect.value = prefs.themeId && allThemes.some((t) => t.id === prefs.themeId)
        ? prefs.themeId
        : "none";
    }

    let evenCheckbox = document.getElementById("even-margins-checkbox");
    if (evenCheckbox) {
      evenCheckbox.checked = Boolean(prefs.evenMargins);
    }

    if (fontSelect) {
      vibes.fonts.forEach((f) => {
        const opt = document.createElement("option");
        opt.value = f.id;
        opt.textContent = f.label;
        fontSelect.appendChild(opt);
      });
      fontSelect.value = prefs.fontId || vibes.fonts[1].id;
    }

    if (paletteSelect) {
      vibes.palettes.forEach((p) => {
        const opt = document.createElement("option");
        opt.value = p.id;
        opt.textContent = p.label;
        paletteSelect.appendChild(opt);
      });
      paletteSelect.value = prefs.paletteId || vibes.palettes[1].id;
    }

    if (doodleSelect) {
      vibes.doodles.forEach((d) => {
        const opt = document.createElement("option");
        opt.value = d.id;
        opt.textContent = d.label;
        doodleSelect.appendChild(opt);
      });
      doodleSelect.value = prefs.doodleId || vibes.doodles[1].id;
    }

    if (sideSelect) {
      sideSelect.value = defaultSide;
    }

    function syncAll() {
      const current = {
        fontId: fontSelect ? fontSelect.value : vibes.fonts[0].id,
        paletteId: paletteSelect ? paletteSelect.value : vibes.palettes[0].id,
        doodleId: doodleSelect ? doodleSelect.value : vibes.doodles[0].id,
        themeId: themeSelect ? themeSelect.value : "none",
        pageSide: sideSelect ? sideSelect.value : defaultSide,
        evenMargins: evenCheckbox ? evenCheckbox.checked : false
      };
      savePrefs(current);
      applyVibeTokens(
        current.fontId,
        current.paletteId,
        current.doodleId,
        current.themeId,
        current.pageSide,
        current.evenMargins
      );
    }

    [fontSelect, paletteSelect, doodleSelect, themeSelect, sideSelect, evenCheckbox].forEach((el) => {
      if (el) el.addEventListener("change", syncAll);
    });

    if (printBtn) {
      printBtn.addEventListener("click", async () => {
        const originalText = printBtn.textContent;
        printBtn.disabled = true;
        printBtn.textContent = "Preparing...";
        try {
          if (document.fonts && document.fonts.ready) {
            await document.fonts.ready;
          }
        } finally {
          printBtn.disabled = false;
          printBtn.textContent = originalText;
          window.print();
        }
      });
    }

    if (trayToggleBtn && guideCard) {
      const updateTrayLabel = () => {
        trayToggleBtn.textContent = guideCard.classList.contains("mobile-collapsed")
          ? "Tray Guide ▾"
          : "Hide Guide ▴";
      };

      if (window.innerWidth >= 860) {
        guideCard.classList.remove("mobile-collapsed");
      }
      updateTrayLabel();

      trayToggleBtn.addEventListener("click", () => {
        guideCard.classList.toggle("mobile-collapsed");
        updateTrayLabel();
      });
    }

    syncAll();
    updatePreviewScale();
    window.addEventListener("resize", updatePreviewScale);
  }

  window.JournalStudio = {
    init: initStudioShell,
    refreshScale: updatePreviewScale
  };
})();
