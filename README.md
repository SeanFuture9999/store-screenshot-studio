# 📱 Store Screenshot Studio

**Generate production-ready App Store & Google Play screenshots in minutes.**

> ✅ iOS App Store + ✅ Google Play — most tools only support iOS. This one does both.

## Features

- **Dual Platform** — Switch between iOS and Android with one click
- **Multiple Export Sizes** — 4 iOS sizes + 2 Android sizes (see table below)
- **A/B Copy Testing** — Each slide has 3 headline variations to test
- **Device Mockups** — iPhone frame + Android phone frame built-in
- **One-Click Export** — Download all slides as PNG at exact App Store / Play Store dimensions
- **Live Preview** — Next.js hot-reload for instant feedback while editing
- **Fully Configurable** — Edit `slides.ts` and `theme.ts` to customize everything

## Quick Start

```bash
git clone https://github.com/YOUR_USERNAME/store-screenshot-studio.git
cd store-screenshot-studio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you'll see the screenshot editor with demo content.

## Customization

### 1. Add Your Screenshots

Place your app screenshots in `public/screenshots/` and update the `id` field in `src/config/slides.ts` to match:

```
public/screenshots/hero.svg       ← replace with your-screenshot.png
public/screenshots/dashboard.svg   ← replace with your-screenshot.png
```

### 2. Edit Slide Copy

Open `src/config/slides.ts` and replace the demo "FocusFlow" content with your app's marketing copy:

```ts
{
  id: "hero",           // matches filename in /public/screenshots/
  label: "Hero Slide",  // shown in the editor UI
  versions: [
    { approach: "Benefit",    headline: "Your Headline\nGoes Here", sub: "Tagline" },
    { approach: "Outcome",    headline: "Alternative\nHeadline",    sub: "Tagline" },
    { approach: "Pain Point", headline: "Third\nVariation" },
  ],
},
```

### 3. Change Colors

Edit `src/config/theme.ts` to match your brand:

```ts
export const BG_DARK  = "#1A1A2E";  // primary background
export const ACCENT   = "#FFD700";  // accent / highlight color
export const TEXT     = "#FFFFFF";   // headline text color
```

## Export Sizes

| Platform | Label           | Width  | Height |
|----------|-----------------|--------|--------|
| iOS      | iPhone 6.9"     | 1320   | 2868   |
| iOS      | iPhone 6.5"     | 1284   | 2778   |
| iOS      | iPhone 6.3"     | 1206   | 2622   |
| iOS      | iPhone 6.1"     | 1125   | 2436   |
| Android  | Phone           | 1080   | 1920   |
| Android  | HD              | 1440   | 2560   |

## Screenshots

> _Demo screenshots coming soon. Run the project locally to see the live preview._

## How It Works

1. The editor renders each slide at the exact export resolution using HTML/CSS
2. `html-to-image` captures each slide as a pixel-perfect PNG
3. A Canvas resize pass ensures the output matches the target dimensions exactly
4. Files are downloaded with descriptive filenames: `01-hero-1320x2868.png`

## Comparison with Alternatives

| Feature | Store Screenshot Studio | [app-store-screenshots](https://github.com/ParthJadhav/app-store-screenshots) |
|---------|------------------------|----------------------------------------------|
| iOS App Store | ✅ | ✅ |
| Google Play (Android) | ✅ | ❌ |
| A/B Copy Testing | ✅ (3 versions per slide) | ❌ |
| Android Device Mockup | ✅ | ❌ |
| Export Sizes | 6 (4 iOS + 2 Android) | iOS only |
| Framework | Next.js | Next.js |

## Tech Stack

- [Next.js](https://nextjs.org/) 16
- [html-to-image](https://github.com/bubkoo/html-to-image) for PNG capture
- [Tailwind CSS](https://tailwindcss.com/) 4
- TypeScript

## License

[MIT](LICENSE)
