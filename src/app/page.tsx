"use client";

import React, { useRef, useState, useCallback } from "react";
import { toPng } from "html-to-image";
import { SLIDE_COPY } from "../config/slides";
import { BG_DARK, BG_DARK2, ACCENT, TEXT, TEXT_DIM, SLIDE_BGS } from "../config/theme";

/* ── Export Sizes ── */
const IOS_SIZES = [
  { label: 'iPhone 6.9"', w: 1320, h: 2868 },
  { label: 'iPhone 6.5"', w: 1284, h: 2778 },
  { label: 'iPhone 6.3"', w: 1206, h: 2622 },
  { label: 'iPhone 6.1"', w: 1125, h: 2436 },
];
const ANDROID_SIZES = [
  { label: "Android Phone", w: 1080, h: 1920 },
  { label: "Android HD", w: 1440, h: 2560 },
];

/* ── iPhone Mockup Constants ── */
const MK_W = 1022;
const MK_H = 2082;
const SC_L = (52 / MK_W) * 100;
const SC_T = (46 / MK_H) * 100;
const SC_W = (918 / MK_W) * 100;
const SC_H = (1990 / MK_H) * 100;
const SC_RX = (126 / 918) * 100;
const SC_RY = (126 / 1990) * 100;

/* ── Phone Components ── */
function Phone({
  src, alt, style, className = "",
}: { src: string; alt: string; style?: React.CSSProperties; className?: string }) {
  return (
    <div className={`relative ${className}`} style={{ aspectRatio: `${MK_W}/${MK_H}`, ...style }}>
      <img src="/mockup-iphone.png" alt="" className="block w-full h-full" draggable={false} />
      <div
        className="absolute z-10 overflow-hidden"
        style={{
          left: `${SC_L}%`, top: `${SC_T}%`,
          width: `${SC_W}%`, height: `${SC_H}%`,
          borderRadius: `${SC_RX}% / ${SC_RY}%`,
        }}
      >
        <img src={src} alt={alt} className="block w-full h-full object-cover object-top" draggable={false} />
      </div>
    </div>
  );
}

function AndroidPhone({
  src, alt, style, className = "",
}: { src: string; alt: string; style?: React.CSSProperties; className?: string }) {
  return (
    <div className={`relative ${className}`} style={{ aspectRatio: "440/960", ...style }}>
      <div
        style={{
          width: "100%", height: "100%", borderRadius: "4% / 2%",
          background: "linear-gradient(180deg, #1a1a1a 0%, #0d0d0d 100%)",
          position: "relative", overflow: "hidden",
          boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08), 0 8px 40px rgba(0,0,0,0.5)",
        }}
      >
        <div style={{
          position: "absolute", top: "1.2%", left: "50%",
          transform: "translateX(-50%)", width: "2.2%", height: "1%",
          borderRadius: "50%", background: "#000",
          border: "1px solid rgba(255,255,255,0.06)", zIndex: 20,
        }} />
        <div style={{
          position: "absolute", left: "3%", top: "2%",
          width: "94%", height: "96%",
          borderRadius: "2.5% / 1.2%", overflow: "hidden", background: "#000",
        }}>
          <img src={src} alt={alt}
            style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
            draggable={false} />
        </div>
      </div>
    </div>
  );
}

/* ── Caption Component ── */
function Caption({
  headline, sub, canvasW, align = "center",
}: { headline: string; sub?: string; canvasW: number; align?: "center" | "left" }) {
  const headSize = canvasW * 0.085;
  const subSize = canvasW * 0.032;
  return (
    <div style={{ textAlign: align, padding: `0 ${canvasW * 0.06}px` }}>
      {sub && (
        <div style={{
          fontSize: subSize, fontWeight: 600, color: ACCENT,
          letterSpacing: "0.1em", marginBottom: canvasW * 0.015,
          textTransform: "uppercase",
        }}>
          {sub}
        </div>
      )}
      <div style={{
        fontSize: headSize, fontWeight: 900, color: TEXT,
        lineHeight: 1.15, whiteSpace: "pre-line",
        textShadow: "0 4px 24px rgba(0,0,0,0.6)",
      }}>
        {headline}
      </div>
    </div>
  );
}

/* ── Decorative glow ── */
function GlowOrb({ color, size, top, left }: { color: string; size: number; top: string; left: string }) {
  return (
    <div style={{
      position: "absolute", top, left, width: size, height: size,
      borderRadius: "50%", background: color, filter: "blur(80px)", opacity: 0.25,
      pointerEvents: "none",
    }} />
  );
}

/* ── Slide Renderer ── */
function SlideContent({
  index, copy, platform, canvasW, canvasH,
}: {
  index: number;
  copy: { headline: string; sub?: string };
  platform: "ios" | "android";
  canvasW: number;
  canvasH: number;
}) {
  const screenshotSrc = `/screenshots/${SLIDE_COPY[index].id}.svg`;
  const PhoneComp = platform === "ios" ? Phone : AndroidPhone;
  const phoneWidth = platform === "ios" ? "84%" : "80%";
  const isHero = index === 0;
  const bg = SLIDE_BGS[index % SLIDE_BGS.length];

  return (
    <div style={{
      width: canvasW, height: canvasH,
      background: bg, position: "relative", overflow: "hidden",
      fontFamily: "var(--font-inter), sans-serif",
    }}>
      <GlowOrb color={ACCENT} size={canvasW * 0.6} top="-10%" left="-20%" />
      <GlowOrb color="#4444FF" size={canvasW * 0.4} top="60%" left="70%" />

      <div style={{
        position: "absolute", top: isHero ? "6%" : "5%", left: 0, right: 0,
        zIndex: 10,
      }}>
        <Caption headline={copy.headline} sub={copy.sub} canvasW={canvasW} />
      </div>

      <div style={{
        position: "absolute", bottom: 0, left: "50%",
        transform: `translateX(-50%) translateY(${isHero ? "12%" : "14%"})`,
        width: phoneWidth, zIndex: 5,
      }}>
        <PhoneComp src={screenshotSrc} alt={SLIDE_COPY[index].label} />
      </div>
    </div>
  );
}

/* ── Main Page ── */
export default function ScreenshotsPage() {
  const [platform, setPlatform] = useState<"ios" | "android">("ios");
  const [sizeIdx, setSizeIdx] = useState(0);
  const [copyIdx, setCopyIdx] = useState<number[]>(SLIDE_COPY.map(() => 0));
  const [exporting, setExporting] = useState(false);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  const sizes = platform === "ios" ? IOS_SIZES : ANDROID_SIZES;
  const currentSize = sizes[sizeIdx] || sizes[0];
  const canvasW = currentSize.w;
  const canvasH = currentSize.h;

  const previewW = 360;
  const scale = previewW / canvasW;

  const setCopyForSlide = (slideIdx: number, vIdx: number) => {
    setCopyIdx((prev) => {
      const n = [...prev];
      n[slideIdx] = vIdx;
      return n;
    });
  };

  const captureSlide = useCallback(async (idx: number): Promise<string> => {
    const el = slideRefs.current[idx];
    if (!el) return "";

    const orig = {
      transform: el.style.transform,
      transformOrigin: el.style.transformOrigin,
      position: el.style.position,
      left: el.style.left,
      top: el.style.top,
      zIndex: el.style.zIndex,
      width: el.style.width,
      height: el.style.height,
    };

    el.style.transform = "none";
    el.style.transformOrigin = "top left";
    el.style.position = "fixed";
    el.style.left = "0";
    el.style.top = "0";
    el.style.zIndex = "99999";
    el.style.width = `${canvasW}px`;
    el.style.height = `${canvasH}px`;

    await new Promise((r) => setTimeout(r, 300));
    await toPng(el, { cacheBust: true });
    await new Promise((r) => setTimeout(r, 100));
    const rawUrl = await toPng(el, { cacheBust: true });

    el.style.transform = orig.transform;
    el.style.transformOrigin = orig.transformOrigin;
    el.style.position = orig.position;
    el.style.left = orig.left;
    el.style.top = orig.top;
    el.style.zIndex = orig.zIndex;
    el.style.width = orig.width;
    el.style.height = orig.height;

    return new Promise<string>((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = canvasW;
        canvas.height = canvasH;
        const ctx = canvas.getContext("2d")!;
        ctx.drawImage(img, 0, 0, canvasW, canvasH);
        resolve(canvas.toDataURL("image/png"));
      };
      img.src = rawUrl;
    });
  }, [canvasW, canvasH]);

  const exportAll = useCallback(async () => {
    setExporting(true);
    try {
      for (let i = 0; i < SLIDE_COPY.length; i++) {
        const dataUrl = await captureSlide(i);
        const link = document.createElement("a");
        link.download = `${String(i + 1).padStart(2, "0")}-${SLIDE_COPY[i].id}-${canvasW}x${canvasH}.png`;
        link.href = dataUrl;
        link.click();
        await new Promise((r) => setTimeout(r, 300));
      }
    } finally {
      setExporting(false);
    }
  }, [canvasW, canvasH, captureSlide]);

  const exportOne = useCallback(async (idx: number) => {
    const dataUrl = await captureSlide(idx);
    const link = document.createElement("a");
    link.download = `${String(idx + 1).padStart(2, "0")}-${SLIDE_COPY[idx].id}-${canvasW}x${canvasH}.png`;
    link.href = dataUrl;
    link.click();
  }, [canvasW, canvasH, captureSlide]);

  return (
    <div style={{ minHeight: "100vh", background: "#111", color: "#fff", fontFamily: "var(--font-inter), sans-serif" }}>
      {/* Toolbar */}
      <div style={{
        position: "sticky", top: 0, zIndex: 50, background: "#1a1a1a",
        borderBottom: "1px solid #333", padding: "12px 24px",
        display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap",
      }}>
        <h1 style={{ fontSize: 18, fontWeight: 700, color: ACCENT, marginRight: 16 }}>
          Store Screenshot Studio
        </h1>

        {/* Platform toggle */}
        <div style={{ display: "flex", gap: 4, background: "#333", borderRadius: 8, padding: 2 }}>
          {(["ios", "android"] as const).map((p) => (
            <button key={p} onClick={() => { setPlatform(p); setSizeIdx(0); }}
              style={{
                padding: "6px 16px", borderRadius: 6, border: "none", cursor: "pointer",
                background: platform === p ? ACCENT : "transparent",
                color: platform === p ? "#000" : "#aaa",
                fontWeight: 600, fontSize: 14,
              }}
            >
              {p === "ios" ? "iOS" : "Android"}
            </button>
          ))}
        </div>

        {/* Size dropdown */}
        <select
          value={sizeIdx}
          onChange={(e) => setSizeIdx(Number(e.target.value))}
          style={{
            background: "#333", color: "#fff", border: "1px solid #555",
            borderRadius: 6, padding: "6px 12px", fontSize: 14,
          }}
        >
          {sizes.map((s, i) => (
            <option key={i} value={i}>{s.label} ({s.w}×{s.h})</option>
          ))}
        </select>

        {/* Export all */}
        <button onClick={exportAll} disabled={exporting}
          style={{
            padding: "8px 20px", borderRadius: 8, border: "none", cursor: "pointer",
            background: exporting ? "#555" : ACCENT,
            color: "#000", fontWeight: 700, fontSize: 14, marginLeft: "auto",
          }}
        >
          {exporting ? "Exporting..." : "Export All PNG"}
        </button>
      </div>

      {/* Slides Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))",
        gap: 24, padding: 24,
      }}>
        {SLIDE_COPY.map((slide, idx) => (
          <div key={slide.id} style={{
            background: "#1e1e1e", borderRadius: 12, overflow: "hidden",
            border: "1px solid #333",
          }}>
            {/* Copy selector */}
            <div style={{ padding: "12px 16px", borderBottom: "1px solid #333" }}>
              <div style={{ fontSize: 13, color: TEXT_DIM, marginBottom: 6 }}>
                #{idx + 1} {slide.label}
              </div>
              <div style={{ display: "flex", gap: 4 }}>
                {slide.versions.map((v, vi) => (
                  <button key={vi} onClick={() => setCopyForSlide(idx, vi)}
                    style={{
                      padding: "4px 10px", borderRadius: 4, border: "none", cursor: "pointer",
                      background: copyIdx[idx] === vi ? ACCENT : "#444",
                      color: copyIdx[idx] === vi ? "#000" : "#ccc",
                      fontSize: 12, fontWeight: 600,
                    }}
                  >
                    {v.approach}
                  </button>
                ))}
              </div>
            </div>

            {/* Preview (scaled) */}
            <div style={{
              width: previewW, height: previewW * (canvasH / canvasW),
              overflow: "hidden", margin: "0 auto",
            }}>
              <div
                ref={(el) => { slideRefs.current[idx] = el; }}
                style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}
              >
                <SlideContent
                  index={idx}
                  copy={slide.versions[copyIdx[idx]]}
                  platform={platform}
                  canvasW={canvasW}
                  canvasH={canvasH}
                />
              </div>
            </div>

            {/* Export single */}
            <div style={{ padding: "8px 16px", borderTop: "1px solid #333", textAlign: "right" }}>
              <button onClick={() => exportOne(idx)}
                style={{
                  padding: "4px 12px", borderRadius: 4, border: `1px solid ${ACCENT}`,
                  background: "transparent", color: ACCENT, cursor: "pointer",
                  fontSize: 12, fontWeight: 600,
                }}
              >
                Export
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
