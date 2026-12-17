/**
 * JOURNAL STUDIO - CURATED VIBE REGISTRY
 * Update fonts, palettes, or SVG doodle packs here anytime without touching HTML/CSS.
 */
window.BUJO_VIBES = {
  fonts: [
    {
      id: "clean-studio",
      label: "Clean Studio (Sans-Serif)",
      googleUrl: "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap",
      headerFont: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      bodyFont: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      headerWeight: "800",
      headerTransform: "uppercase",
      headerSpacing: "1px"
    },
    {
      id: "kawaii-cloud",
      label: "Kawaii Cloud (Cute & Rounded)",
      googleUrl: "https://fonts.googleapis.com/css2?family=Fredoka:wght@600&family=Quicksand:wght@500;700&display=swap",
      headerFont: "'Fredoka', cursive, sans-serif",
      bodyFont: "'Quicksand', sans-serif",
      headerWeight: "600",
      headerTransform: "none",
      headerSpacing: "0.4px"
    },
    {
      id: "pastel-princess",
      label: "Pastel Princess (Script + Neat Print)",
      googleUrl: "https://fonts.googleapis.com/css2?family=Pacifico&family=Nunito:wght@500;700&display=swap",
      headerFont: "'Pacifico', cursive",
      bodyFont: "'Nunito', sans-serif",
      headerWeight: "400",
      headerTransform: "none",
      headerSpacing: "0.3px"
    },
    {
      id: "doodle-notebook",
      label: "Doodle Notebook (Hand-Lettered)",
      googleUrl: "https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap",
      headerFont: "'Patrick Hand', cursive",
      bodyFont: "'Patrick Hand', cursive",
      headerWeight: "400",
      headerTransform: "none",
      headerSpacing: "0.5px"
    },
    {
      id: "storybook-comic",
      label: "Storybook Graphic (Fun & Bold)",
      googleUrl: "https://fonts.googleapis.com/css2?family=Chewy&family=Comic+Neue:wght@400;700&display=swap",
      headerFont: "'Chewy', cursive",
      bodyFont: "'Comic Neue', cursive, sans-serif",
      headerWeight: "400",
      headerTransform: "none",
      headerSpacing: "0.6px"
    }
  ],

  palettes: [
    {
      id: "minimal-slate",
      label: "1. Minimal Slate (Monochrome)",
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
      id: "lavender-dream",
      label: "3. Lavender Dream",
      primaryInk: "#3b0764",
      accentInk: "#7e22ce",
      tintBg: "#faf5ff",
      headerBg: "#f3e8ff",
      ruleLine: "#d8b4fe"
    },
    {
      id: "mint-lemonade",
      label: "4. Mint Lemonade",
      primaryInk: "#064e3b",
      accentInk: "#059669",
      tintBg: "#ecfdf5",
      headerBg: "#d1fae5",
      ruleLine: "#6ee7b7"
    },
    {
      id: "sky-cloud",
      label: "5. Sky Cloud Pastel",
      primaryInk: "#0c4a6e",
      accentInk: "#0284c7",
      tintBg: "#f0f9ff",
      headerBg: "#e0f2fe",
      ruleLine: "#7dd3fc"
    },
    {
      id: "peach-blossom",
      label: "6. Peach Blossom",
      primaryInk: "#7c2d12",
      accentInk: "#ea580c",
      tintBg: "#fff7ed",
      headerBg: "#ffedd5",
      ruleLine: "#fdba74"
    },
    {
      id: "olive-garden",
      label: "7. Olive Garden Sage",
      primaryInk: "#1c2b18",
      accentInk: "#65a30d",
      tintBg: "#f7fee7",
      headerBg: "#ecfccb",
      ruleLine: "#bef264"
    },
    {
      id: "autumn-harvest",
      label: "8. Autumn Harvest",
      primaryInk: "#432818",
      accentInk: "#9c6644",
      tintBg: "#faf6f3",
      headerBg: "#ede0d4",
      ruleLine: "#ddb892"
    },
    {
      id: "christmas-festive",
      label: "9. Christmas Festive",
      primaryInk: "#14532d",
      accentInk: "#b91c1c",
      tintBg: "#fefce8",
      headerBg: "#dcfce7",
      ruleLine: "#fcd34d"
    }
  ],

  doodles: [
    {
      id: "none",
      label: "Minimal (No Doodles)",
      cornerSvg: "",
      dividerSvg: ""
    },
    {
      id: "sparkles",
      label: "Stars & Sparkles ✨",
      cornerSvg: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M16 3 L18.5 11.5 L27 14 L18.5 16.5 L16 25 L13.5 16.5 L5 14 L13.5 11.5 Z"/>
        <path d="M25 4 L26 7 L29 8 L26 9 L25 12 L24 9 L21 8 L24 7 Z"/>
        <circle cx="7" cy="24" r="1.5" fill="currentColor"/>
      </svg>`,
      dividerSvg: `<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1l1.8 4.8L15 7.5l-5.2 1.7L8 14l-1.8-4.8L1 7.5l5.2-1.7z"/></svg>`
    },
    {
      id: "daisies",
      label: "Cute Daisies & Leaves 🌼",
      cornerSvg: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="16" cy="16" r="3" fill="currentColor"/>
        <ellipse cx="16" cy="8.5" rx="2.5" ry="4.5"/>
        <ellipse cx="16" cy="23.5" rx="2.5" ry="4.5"/>
        <ellipse cx="8.5" cy="16" rx="4.5" ry="2.5"/>
        <ellipse cx="23.5" cy="16" rx="4.5" ry="2.5"/>
        <ellipse cx="10.8" cy="10.8" rx="2.5" ry="4.2" transform="rotate(-45 10.8 10.8)"/>
        <ellipse cx="21.2" cy="21.2" rx="2.5" ry="4.2" transform="rotate(-45 21.2 21.2)"/>
        <ellipse cx="21.2" cy="10.8" rx="2.5" ry="4.2" transform="rotate(45 21.2 10.8)"/>
        <ellipse cx="10.8" cy="21.2" rx="2.5" ry="4.2" transform="rotate(45 10.8 21.2)"/>
      </svg>`,
      dividerSvg: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="2" fill="currentColor"/><circle cx="8" cy="3.5" r="1.8"/><circle cx="8" cy="12.5" r="1.8"/><circle cx="3.5" cy="8" r="1.8"/><circle cx="12.5" cy="8" r="1.8"/></svg>`
    },
    {
      id: "stationery",
      label: "Hearts & Pencils ✏️",
      cornerSvg: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
        <path d="M16 26 C16 26 5 18.5 5 11.5 C5 8 7.8 5.5 11 5.5 C13.2 5.5 15 6.8 16 8.5 C17 6.8 18.8 5.5 21 5.5 C24.2 5.5 27 8 27 11.5 C27 18.5 16 26 16 26 Z"/>
        <path d="M22 4 L25 2 M27 7 L29 6" stroke-width="1.6"/>
      </svg>`,
      dividerSvg: `<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 14s-5.5-3.6-5.5-7.6A3.2 3.2 0 0 1 8 4.4a3.2 3.2 0 0 1 5.5 2C13.5 10.4 8 14 8 14z"/></svg>`
    },
    {
      id: "clouds",
      label: "Cozy Clouds & Moon 🌙",
      cornerSvg: `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 24 H23 A5 5 0 0 0 23 14 A6.5 6.5 0 0 0 10.5 12 A4.5 4.5 0 0 0 9 24 Z"/>
        <path d="M24 6 A3.5 3.5 0 0 1 20 10 A3.5 3.5 0 0 0 24 6 Z" fill="currentColor"/>
      </svg>`,
      dividerSvg: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4.5 12.5h7a2.5 2.5 0 0 0 0-5 3.2 3.2 0 0 0-6.2-.8 2.2 2.2 0 0 0-.8 5.8z"/></svg>`
    }
  ]
};
