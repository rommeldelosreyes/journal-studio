/* ==========================================================================
   JOURNAL STUDIO - SHARED A5 PRINT & MOBILE UI STYLESHEET
   Physical A5 Dimensions: 148mm x 210mm
   Asymmetric Hole-Punch Gutters: 8mm Outer / 13.5mm Inner
   Universal Easy-Print Gutter: 13.5mm Both Sides
   ========================================================================== */

@page {
  size: 148mm 210mm;
  margin: 0;
}

:root {
  /* Default Theme Tokens (Overridden dynamically by shared.js) */
  --primary-ink: #111827;
  --accent-ink: #4b5563;
  --tint-bg: #f3f4f6;
  --header-bg: #e5e7eb;
  --rule-line: #d1d5db;

  /* Default Font Tokens */
  --header-font: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --body-font: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --header-weight: 800;
  --header-transform: uppercase;
  --header-spacing: 1px;
}

* {
  box-sizing: border-box;
  -webkit-print-color-adjust: exact !important;
  print-color-adjust: exact !important;
}

body {
  margin: 0;
  padding: 0;
  background-color: #1e2028;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  color: #f3f4f6;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* --- MOBILE-FIRST TOP NAVIGATION & VIBE BAR --- */
.studio-topbar {
  width: 100%;
  max-width: 960px;
  background: #ffffff;
  color: #111827;
  padding: 10px 14px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 20;
}

@media (min-width: 768px) {
  .studio-topbar {
    margin: 12px auto 8px auto;
    border-radius: 10px;
    padding: 12px 18px;
  }
}

.topbar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.home-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  text-decoration: none;
  font-size: 12px;
  font-weight: 700;
  color: #374151;
  background: #f3f4f6;
  border: 1px solid #d1d5db;
  padding: 5px 10px;
  border-radius: 6px;
}

.home-link:hover {
  background: #e5e7eb;
}

.template-badge {
  font-size: 13px;
  font-weight: 800;
  color: #111827;
  letter-spacing: 0.2px;
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.tray-toggle-btn {
  background: #eff6ff;
  color: #1d4ed8;
  border: 1px solid #bfdbfe;
  font-size: 12px;
  font-weight: 700;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
}

.print-btn {
  background: #111827;
  color: #ffffff;
  border: none;
  font-size: 12px;
  font-weight: 700;
  padding: 7px 14px;
  border-radius: 6px;
  cursor: pointer;
}

.print-btn:disabled {
  opacity: 0.6;
  cursor: wait;
}

/* Vibe Controls Grid (2x2 on Phone, 1x4 on Desktop) */
.vibe-controls {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

@media (min-width: 768px) {
  .vibe-controls {
    grid-template-columns: repeat(4, 1fr);
  }
}

.vibe-field {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.vibe-field label {
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  color: #6b7280;
}

.vibe-field select {
  width: 100%;
  padding: 6px 8px;
  font-size: 12px;
  font-weight: 600;
  color: #111827;
  background-color: #f9fafb;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  cursor: pointer;
}

/* Optional Template-Specific Sub-Bar */
.template-subbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding-top: 6px;
  border-top: 1px solid #e5e7eb;
}

.even-margin-toggle {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 700;
  color: #374151;
  background: #f3f4f6;
  border: 1px solid #d1d5db;
  padding: 4px 10px;
  border-radius: 6px;
  cursor: pointer;
  user-select: none;
}

.even-margin-toggle input {
  cursor: pointer;
  accent-color: #2563eb;
}

/* --- WORKSPACE & RESPONSIVE MOBILE SCALER --- */
.workspace {
  width: 100%;
  max-width: 1020px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 12px 8px 28px 8px;
}

@media (min-width: 860px) {
  .workspace {
    flex-direction: row;
    justify-content: center;
    align-items: flex-start;
    gap: 24px;
  }
}

/* Wrapper gets dynamically sized by shared.js so mobile has zero dead whitespace */
.preview-viewport {
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
}

.preview-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 148mm;
  height: 210mm;
  transform-origin: top left;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.55);
  background-color: #ffffff;
}

/* --- PHYSICAL A5 SHEET CONTAINER --- */
.sheet {
  width: 148mm;
  height: 210mm;
  background-color: #ffffff;
  color: var(--primary-ink);
  font-family: var(--body-font);
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}

/* Left Page: 8mm Left Outer, 13.5mm Right Inner (Binder Holes) */
.sheet.layout-left {
  padding: 10mm 13.5mm 9mm 8mm;
}

/* Right Page: 13.5mm Left Inner (Binder Holes), 8mm Right Outer */
.sheet.layout-right {
  padding: 10mm 8mm 9mm 13.5mm;
}

/* Universal Easy-Print Mode: 13.5mm on BOTH Left & Right (works on either side of binder) */
.sheet.layout-even {
  padding: 10mm 13.5mm 9mm 13.5mm;
}

/* Shared Sheet Header */
.sheet-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1.5pt solid var(--primary-ink);
  padding-bottom: 1.8mm;
  margin-bottom: 2.5mm;
  gap: 2mm;
}

.sheet.layout-right .sheet-header {
  flex-direction: row-reverse;
}

.sheet-title-group {
  display: flex;
  align-items: center;
  gap: 2mm;
}

.sheet-title {
  font-family: var(--header-font);
  font-weight: var(--header-weight);
  text-transform: var(--header-transform);
  letter-spacing: var(--header-spacing);
  font-size: 15pt;
  line-height: 1.1;
  color: var(--primary-ink);
}

.sheet-subtitle {
  font-size: 8pt;
  font-weight: 700;
  color: var(--accent-ink);
  letter-spacing: 0.3px;
}

.doodle-corner {
  width: 7.5mm;
  height: 7.5mm;
  color: var(--accent-ink);
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.doodle-corner svg {
  width: 100%;
  height: 100%;
}

.doodle-corner:empty {
  display: none;
}

/* --- BROTHER DCP-T730DW TRAY LOADING GUIDE --- */
.guide-card {
  width: 268px;
  background: #16181f;
  border-radius: 10px;
  padding: 14px;
  color: #e5e7eb;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
  border: 1px solid #323644;
  flex-shrink: 0;
}

.guide-card.mobile-collapsed {
  display: none;
}

.guide-header {
  font-size: 12px;
  font-weight: 800;
  color: #38bdf8;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 2px;
}

.guide-printer-model {
  font-size: 10.5px;
  color: #9ca3af;
  margin-bottom: 10px;
}

.tray-box {
  width: 100%;
  height: 196px;
  background: #0f172a;
  border: 2px solid #334155;
  border-radius: 8px;
  position: relative;
  padding: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.feed-direction {
  color: #f87171;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.5px;
  margin-bottom: 6px;
}

.paper-tray-graphic {
  width: 100px;
  height: 140px;
  background: #ffffff;
  border-radius: 2px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.65);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tray-clip-left,
.tray-clip-right {
  position: absolute;
  top: 52px;
  width: 6px;
  height: 32px;
  background-color: #22c55e;
  border-radius: 2px;
}

.tray-clip-left { left: 56px; }
.tray-clip-right { right: 56px; }

.punch-hole-column {
  position: absolute;
  top: 8px;
  bottom: 8px;
  width: 8px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
}

.punch-hole-column.holes-left { left: 3px; }
.punch-hole-column.holes-right { right: 3px; }

.hole-dot {
  width: 3.5px;
  height: 3.5px;
  border-radius: 50%;
  background: #374151;
}

.paper-face-text {
  color: #4b5563;
  font-size: 9px;
  font-weight: 700;
  text-transform: uppercase;
  text-align: center;
  line-height: 1.25;
}

.instruction-steps {
  margin-top: 10px;
  font-size: 11px;
  color: #d1d5db;
  line-height: 1.45;
}

.instruction-steps strong {
  color: #facc15;
}

/* --- PRINT MEDIA OVERRIDES (TRUE 148mm x 210mm WYSIWYG) --- */
@media print {
  body {
    background: #ffffff !important;
    display: block !important;
  }

  .studio-topbar,
  .guide-card,
  .no-print {
    display: none !important;
  }

  .workspace,
  .preview-viewport {
    margin: 0 !important;
    padding: 0 !important;
    width: 148mm !important;
    height: 210mm !important;
    display: block !important;
    overflow: visible !important;
  }

  .preview-container {
    position: static !important;
    transform: none !important;
    box-shadow: none !important;
    width: 148mm !important;
    height: 210mm !important;
  }

  .sheet {
    margin: 0 !important;
    box-shadow: none !important;
  }
}
