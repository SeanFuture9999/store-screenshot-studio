/**
 * Brand / color tokens for your screenshots.
 * Edit these to match your app's visual identity.
 */
export const BG_DARK = "#1A1A2E";
export const BG_DARK2 = "#16213E";
export const ACCENT = "#FFD700";
export const TEXT = "#FFFFFF";
export const TEXT_DIM = "#AAAAAA";

/** Background gradients applied to each slide (cycles if fewer than slides). */
export const SLIDE_BGS = [
  `linear-gradient(180deg, ${BG_DARK} 0%, #0F0F23 100%)`,
  `linear-gradient(180deg, ${BG_DARK2} 0%, #0D1B2A 100%)`,
  `linear-gradient(180deg, #1E1E3F 0%, ${BG_DARK} 100%)`,
  `linear-gradient(180deg, #0D1B2A 0%, #162447 100%)`,
  `linear-gradient(180deg, ${BG_DARK} 0%, #1E1E3F 100%)`,
  `linear-gradient(180deg, #162447 0%, ${BG_DARK} 100%)`,
];
