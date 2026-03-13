/**
 * Generate 6 placeholder PNG screenshots (1080×1920) with gradient backgrounds.
 * Run: node scripts/generate-placeholders.mjs
 *
 * Uses Node.js built-in — no extra dependencies needed (requires Node 18+).
 */

import { writeFileSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, "..", "public", "screenshots");
mkdirSync(outDir, { recursive: true });

const W = 1080;
const H = 1920;

const names = ["hero", "dashboard", "focus-timer", "analytics", "habits", "widgets"];
const colors = [
  ["#667eea", "#764ba2"],
  ["#f093fb", "#f5576c"],
  ["#4facfe", "#00f2fe"],
  ["#43e97b", "#38f9d7"],
  ["#fa709a", "#fee140"],
  ["#a18cd1", "#fbc2eb"],
];

// Generate a simple SVG and convert to PNG-like placeholder
// Since we can't use canvas in pure Node without deps, we'll create SVG files
// and users can open them or the app will display them as-is.

for (let i = 0; i < 6; i++) {
  const [c1, c2] = colors[i];
  const label = `Screenshot ${i + 1}`;
  const sublabel = names[i].replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <text x="540" y="880" text-anchor="middle" font-family="Arial, sans-serif" font-size="72" font-weight="bold" fill="white" opacity="0.9">${label}</text>
  <text x="540" y="960" text-anchor="middle" font-family="Arial, sans-serif" font-size="36" fill="white" opacity="0.6">${sublabel}</text>
  <text x="540" y="1040" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" fill="white" opacity="0.4">${W} × ${H}</text>
  <rect x="390" y="1100" width="300" height="6" rx="3" fill="white" opacity="0.2"/>
</svg>`;

  // Write as SVG (browsers handle SVG in <img> tags fine)
  writeFileSync(join(outDir, `${names[i]}.svg`), svg);
  console.log(`✅ Created ${names[i]}.svg`);
}

console.log(`\nDone! Place your real screenshots in public/screenshots/ as PNG files.`);
console.log(`Update the slide IDs in src/config/slides.ts to match your filenames.`);
