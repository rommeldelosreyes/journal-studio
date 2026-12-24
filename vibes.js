/**
 * JOURNAL STUDIO - MODULAR VIBE & THEME ENGINE
 * Includes Font Vibes, Color Palettes, Corner/Divider Doodles,
 * and Character/Image Print Themes (pointing to assets/).
 */
window.BUJO_VIBES = {
  fonts: [
    {
      id: "minimal-sans",
      label: "Clean & Modern (Inter)",
      googleUrl: "https://fonts.googleapis.com/css2?family=Inter:wght@500;700;800&display=swap",
      headerFont: "'Inter', -apple-system, sans-serif",
      bodyFont: "'Inter', -apple-system, sans-serif",
      headerWeight: 800,
      headerTransform: "uppercase",
      headerSpacing: "0.8px"
    },
    {
      id: "kawaii-cloud",
      label: "Kawaii Cloud (Cute & Rounded)",
      googleUrl: "https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Nunito:wght@600;700;800&display=swap",
      headerFont: "'Fredoka', sans-serif",
      bodyFont: "'Nunito', sans-serif",
      headerWeight: 600,
      headerTransform: "none",
      headerSpacing: "0.2px"
    },
    {
      id: "handwritten-cozy",
      label: "Cozy Handwriting (Patrick Hand)",
      googleUrl: "https://fonts.googleapis.com/css2?family=Patrick+Hand&family=Quicksand:wght@600;700&display=swap",
      headerFont: "'Patrick Hand', cursive",
      bodyFont: "'Quicksand', sans-serif",
      headerWeight: 400,
      headerTransform: "none",
      headerSpacing: "0.4px"
    },
    {
      id: "storybook-serif",
      label: "Storybook Classic (Playfair)",
      googleUrl: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Lora:wght@500;700&display=swap",
      headerFont: "'Playfair Display', serif",
      bodyFont: "'Lora', serif",
      headerWeight: 800,
      headerTransform: "none",
      headerSpacing: "0.2px"
    }
  ],

  palettes: [
    {
      id: "ink-classic",
      label: "1. Ink Classic (B&W)",
      primaryInk: "#111827",
      accentInk: "#4b5563",
      tintBg: "#f3f4f6",
      headerBg: "#e5e7eb",
      ruleLine: "#d1d5db"
    },
    {
      id: "strawberry-milk",
      label: "2. Strawberry Milkshake",
      primaryInk: "#831843",
      accentInk: "#db2777",
      tintBg: "#fdf2f8",
      headerBg: "#fce7f3",
      ruleLine: "#f9a8d4"
    },
    {
      id: "cinnamoroll-blue",
      label: "3. Cinnamoroll Sky Blue",
      primaryInk: "#1e3a8a",
      accentInk: "#3b82f6",
      tintBg: "#f0f9ff",
      headerBg: "#dbeafe",
      ruleLine: "#93c5fd"
    },
    {
      id: "matcha-cream",
      label: "4. Matcha Cream",
      primaryInk: "#14532d",
      accentInk: "#16a34a",
      tintBg: "#f0fdf4",
      headerBg: "#dcfce7",
      ruleLine: "#86efac"
    },
    {
      id: "lavender-mist",
      label: "5. Lavender Mist",
      primaryInk: "#4c1d95",
      accentInk: "#7c3aed",
      tintBg: "#f5f3ff",
      headerBg: "#ede9fe",
      ruleLine: "#c4b5fd"
    },
    {
      id: "peach-sorbet",
      label: "6. Peach Sorbet",
      primaryInk: "#7c2d12",
      accentInk: "#ea580c",
      tintBg: "#fff7ed",
      headerBg: "#ffedd5",
      ruleLine: "#fdba74"
    },
    {
      id: "christmas-festive",
      label: "7. Christmas Festive",
      primaryInk: "#14532d",
      accentInk: "#b91c1c",
      tintBg: "#f0fdf4",
      headerBg: "#dcfce7",
      ruleLine: "#fca5a5"
    }
  ],

  doodles: [
    {
      id: "none",
      label: "No Doodles (Minimal)",
      cornerSvg: "",
      dividerSvg: ""
    },
    {
      id: "stars-sparkles",
      label: "Stars & Sparkles ✨",
      cornerSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z"/><circle cx="19" cy="5" r="1.2" fill="currentColor"/><circle cx="5" cy="19" r="1" fill="currentColor"/></svg>`,
      dividerSvg: `<svg viewBox="0 0 120 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 6h46M72 6h46"/><path d="M60 1l1.5 3.5L65 6l-3.5 1.5L60 11l-1.5-3.5L55 6l3.5-1.5L60 1z"/></svg>`
    },
    {
      id: "clouds-moon",
      label: "Cozy Clouds & Moon 🌙",
      cornerSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H7a4 4 0 01-.5-7.97A5.5 5.5 0 0117 9.5a3.5 3.5 0 01.5 9.5z"/></svg>`,
      dividerSvg: `<svg viewBox="0 0 120 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 6h44M74 6h44"/><circle cx="60" cy="6" r="3"/></svg>`
    },
    {
      id: "hearts-bows",
      label: "Tiny Hearts & Dots ♥",
      cornerSvg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.6l-1-1a5.5 5.5 0 00-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 000-7.8z"/></svg>`,
      dividerSvg: `<svg viewBox="0 0 120 12" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 6h46M72 6h46"/><circle cx="56" cy="6" r="1.3" fill="currentColor"/><circle cx="60" cy="6" r="2" fill="currentColor"/><circle cx="64" cy="6" r="1.3" fill="currentColor"/></svg>`
    }
  ],

  themes: [
    {
      id: "none",
      label: "None (Plain Paper)",
      headerUrl: "",
      backdropUrl: "",
      backdropPosition: "bottom right",
      backdropSize: "55%",
      backdropOpacity: 0
    },
    {
      id: "cinnamoroll-sky",
      label: "Cinnamoroll Sky ☁️",
      headerUrl: "assets/cinnamoroll-sky-header-01.jpeg",
      backdropUrl: "assets/cinnamoroll-sky-backdrop-01.jpeg",
      backdropPosition: "bottom right",
      backdropSize: "62%",
      backdropOpacity: 0.35
    }
  ]
};
