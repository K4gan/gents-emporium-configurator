"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, AnimatePresence, useMotionValue } from "framer-motion";
import { useShirtStore } from "@/stores/useShirtStore";
import type { FabricOption, CollarOption } from "@/types/shirt";

// ─────────────────────────────────────────────────────────────────────────────
// Fabric renk haritası — mix-blend-mode: multiply için optimize renkler
// ─────────────────────────────────────────────────────────────────────────────

const FABRIC_COLORS: Record<NonNullable<FabricOption>, string> = {
  poplin:           "#f0f0ed",   // AARAU   – Milano Beyaz
  sateen:           "#cddcec",   // ANDIJAN – Napoli Mavi
  linen:            "#1e3a52",   // ANZIO   – Lacivert
  jersey:           "#d4c5a9",   // CHESTER – Krem
  "sateen-poplin":  "#bfcfba",   // Floransa Yeşil
  velvet:           "#5a3e2b",   // Havana Kahve
  "twinn-gabardin": "#9faec0",   // Oxford Gri
};

const FABRIC_LABELS: Record<NonNullable<FabricOption>, string> = {
  poplin:           "Milano Beyaz",
  sateen:           "Napoli Mavi",
  linen:            "Anzio Lacivert",
  jersey:           "Chester Krem",
  "sateen-poplin":  "Floransa Yeşil",
  velvet:           "Havana Kahve",
  "twinn-gabardin": "Oxford Gri",
};

function fabricColor(fabric: FabricOption): string {
  return fabric ? FABRIC_COLORS[fabric] : "#f0f0ed";
}

// ─────────────────────────────────────────────────────────────────────────────
// Yaka SVG path verileri
// viewBox: "0 0 300 270" (shirt-wrapper oranıyla eşleşiyor: 527/474 ≈ 1.11)
// Koordinatlar gömlek görselindeki gerçek yaka pozisyonuna göre ayarlandı
// ─────────────────────────────────────────────────────────────────────────────

interface CollarPaths {
  label: string;
  leftOuter:  string;
  rightOuter: string;
  leftInner:  string;
  rightInner: string;
  outline:    string;
  neck:       string;
  hasDots?:   boolean;
}

const COLLAR_PATHS: Partial<Record<NonNullable<CollarOption>, CollarPaths>> = {
  kent: {
    label:      "Klasik Yaka",
    // Orta uzunluk, sivri uç
    leftOuter:  "M 128 42 L 108 56 L 111 78 L 150 68 Z",
    rightOuter: "M 172 42 L 192 56 L 189 78 L 150 68 Z",
    leftInner:  "M 128 42 L 112 74 L 150 65 Z",
    rightInner: "M 172 42 L 188 74 L 150 65 Z",
    outline:    "M 128 42 L 108 56 L 111 78 L 150 68 L 189 78 L 192 56 L 172 42",
    neck:       "M 124 38 Q 150 26 176 38 L 173 60 Q 150 50 127 60 Z",
  },
  cutaway: {
    label:      "İtalyan Yaka",
    // Geniş cutaway — uçlar çok yana açılmış
    leftOuter:  "M 130 42 L 90 62 L 95 82 L 150 70 Z",
    rightOuter: "M 170 42 L 210 62 L 205 82 L 150 70 Z",
    leftInner:  "M 130 42 L 93 78 L 150 67 Z",
    rightInner: "M 170 42 L 207 78 L 150 67 Z",
    outline:    "M 130 42 L 90 62 L 95 82 L 150 70 L 205 82 L 210 62 L 170 42",
    neck:       "M 126 38 Q 150 26 174 38 L 171 62 Q 150 52 129 62 Z",
  },
  "button-down": {
    label:      "Düğmeli Yaka",
    // Dar, uçlar hafif aşağı — ve uçlarda düğme var
    leftOuter:  "M 130 42 L 115 52 L 117 74 L 150 66 Z",
    rightOuter: "M 170 42 L 185 52 L 183 74 L 150 66 Z",
    leftInner:  "M 130 42 L 118 70 L 150 63 Z",
    rightInner: "M 170 42 L 182 70 L 150 63 Z",
    outline:    "M 130 42 L 115 52 L 117 74 L 150 66 L 183 74 L 185 52 L 170 42",
    neck:       "M 126 38 Q 150 26 174 38 L 171 58 Q 150 48 129 58 Z",
    hasDots:    true,
  },
  mandarin: {
    label:      "Mandarin Yaka",
    // Dik, yuvarlak kenar — yaka açılmıyor
    leftOuter:  "M 126 38 L 124 58 L 150 62 Z",
    rightOuter: "M 174 38 L 176 58 L 150 62 Z",
    leftInner:  "M 126 38 L 124 58 L 150 62 Z",
    rightInner: "M 174 38 L 176 58 L 150 62 Z",
    outline:    "M 124 58 Q 150 64 176 58 L 174 38 Q 150 30 126 38 Z",
    neck:       "M 124 38 Q 150 28 176 38 L 174 38 Q 150 30 126 38 Z",
  },
  spread: {
    label:      "Spread Yaka",
    // Kent ile cutaway arası — orta açıklık
    leftOuter:  "M 129 42 L 100 58 L 103 80 L 150 69 Z",
    rightOuter: "M 171 42 L 200 58 L 197 80 L 150 69 Z",
    leftInner:  "M 129 42 L 102 76 L 150 66 Z",
    rightInner: "M 171 42 L 198 76 L 150 66 Z",
    outline:    "M 129 42 L 100 58 L 103 80 L 150 69 L 197 80 L 200 58 L 171 42",
    neck:       "M 125 38 Q 150 26 175 38 L 172 61 Q 150 51 128 61 Z",
  },
};

const COLLAR_LABELS: Partial<Record<NonNullable<CollarOption>, string>> = {
  kent:          "Klasik Yaka",
  cutaway:       "İtalyan Yaka",
  "button-down": "Düğmeli Yaka",
  mandarin:      "Mandarin",
  spread:        "Spread",
};

// ─────────────────────────────────────────────────────────────────────────────
// CollarSVG — sadece yaka katmanı, gömlek görselinin üstüne oturur
// ─────────────────────────────────────────────────────────────────────────────

function CollarSVG({
  collar,
  color,
}: {
  collar: CollarOption;
  color: string;
}) {
  const paths = collar ? COLLAR_PATHS[collar] : null;
  if (!paths) return null;

  // Çok koyu renkler için yaka biraz daha açık olsun
  const collarColor = color;

  return (
    <AnimatePresence mode="wait">
      <motion.svg
        key={collar}
        viewBox="0 0 300 270"
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 15 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <defs>
          <linearGradient id="collarShadeL" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#000" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="collarHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.20" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        {/* Boyun bandı */}
        <motion.path
          d={paths.neck}
          fill={collarColor}
          stroke="rgba(30,30,30,0.20)"
          strokeWidth={0.8}
          animate={{ fill: collarColor }}
          transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
        />

        {/* Sol yaka — dış */}
        <motion.path
          d={paths.leftOuter}
          fill={collarColor}
          stroke="rgba(30,30,30,0.25)"
          strokeWidth={0.9}
          strokeLinejoin="round"
          animate={{ fill: collarColor }}
          transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
        />
        {/* Sol yaka gölge */}
        <path d={paths.leftOuter} fill="url(#collarShadeL)" />
        {/* Sol yaka highlight */}
        <path d={paths.leftInner} fill="url(#collarHighlight)" />

        {/* Sağ yaka — dış */}
        <motion.path
          d={paths.rightOuter}
          fill={collarColor}
          stroke="rgba(30,30,30,0.18)"
          strokeWidth={0.9}
          strokeLinejoin="round"
          animate={{ fill: collarColor }}
          transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
        />
        {/* Sağ yaka gölge */}
        <path d={paths.rightOuter} fill="rgba(0,0,0,0.04)" />
        {/* Sağ highlight */}
        <path d={paths.rightInner} fill="rgba(255,255,255,0.12)" />

        {/* Kontur çizgisi */}
        <path
          d={paths.outline}
          fill="none"
          stroke="rgba(30,30,30,0.15)"
          strokeWidth={0.8}
          strokeLinejoin="round"
        />

        {/* Düğmeli yaka uç düğmeleri */}
        {paths.hasDots && (
          <>
            <circle cx={117} cy={74} r={2.8} fill="rgba(30,30,30,0.55)" />
            <circle cx={183} cy={74} r={2.8} fill="rgba(30,30,30,0.55)" />
          </>
        )}
      </motion.svg>
    </AnimatePresence>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Ana component
// ─────────────────────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────────────────────
// MonogramSVG — sol göğüs bölgesinde nakış etkisi
// viewBox="0 0 300 270" (CollarSVG ile aynı koordinat sistemi)
// Sol göğüs merkezi ≈ (105, 128) bu viewBox içinde
// ─────────────────────────────────────────────────────────────────────────────

// font-size haritası (1-5 scale)
const MONOGRAM_FONT_SIZES = [8, 12, 17, 23, 30];

interface DraggableMonogramProps {
  text:        string;
  fabricColor: string;
  x:           number;
  y:           number;
  size:        number;
  containerRef: React.RefObject<HTMLDivElement | null>;
  onPositionChange: (x: number, y: number) => void;
}

function DraggableMonogram({
  text, fabricColor: fc, x, y, size, containerRef, onPositionChange,
}: DraggableMonogramProps) {
  const isDark      = ["#1e3a52", "#5a3e2b"].includes(fc);
  const color       = isDark ? "rgba(255,255,255,0.60)" : "rgba(20,20,20,0.38)";
  const shadowColor = isDark ? "rgba(0,0,0,0.35)"        : "rgba(255,255,255,0.80)";
  const fontSize    = MONOGRAM_FONT_SIZES[size - 1] ?? 12;

  // Framer Motion x/y değerleri — her drag sonrası sıfırlanır
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  function handleDragEnd(_: unknown, info: { offset: { x: number; y: number } }) {
    const el = containerRef.current;
    if (!el) return;
    const { width, height } = el.getBoundingClientRect();
    const newX = x + (info.offset.x / width)  * 100;
    const newY = y + (info.offset.y / height) * 100;
    onPositionChange(newX, newY);
    // CSS konumuna devret, motion offset'i sıfırla
    mx.set(0);
    my.set(0);
  }

  return (
    <AnimatePresence>
      {text.length > 0 && (
        <motion.div
          key="monogram"
          drag
          dragMomentum={false}
          dragElastic={0}
          dragConstraints={containerRef}
          style={{
            position:    "absolute",
            left:        `${x}%`,
            top:         `${y}%`,
            x:            mx,
            y:            my,
            zIndex:       20,
            cursor:       "move",
            userSelect:   "none",
            transform:    "translate(-50%, -50%)",
            touchAction:  "none",
          }}
          onDragEnd={handleDragEnd}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.3 }}
        >
          {/* Monogram yazısı */}
          <span
            style={{
              fontFamily:   "'Playfair Display', Georgia, serif",
              fontStyle:    "italic",
              fontSize:     `${fontSize}px`,
              letterSpacing: text.length > 1 ? "2px" : "0",
              color,
              textShadow:   `0.5px 0.8px 1px ${shadowColor}`,
              display:      "block",
              lineHeight:   1,
              pointerEvents: "none",
            }}
          >
            {text}
          </span>

          {/* Altındaki dekoratif çizgi */}
          <div
            style={{
              marginTop:       "2px",
              height:          "0.5px",
              width:           "100%",
              background:      color,
              borderRadius:    "1px",
              pointerEvents:   "none",
            }}
          />

          {/* Sürükleme ipucu halkası */}
          <div
            style={{
              position:      "absolute",
              inset:         "-6px",
              border:        `1px dashed ${isDark ? "rgba(255,255,255,0.18)" : "rgba(0,0,0,0.12)"}`,
              borderRadius:  "2px",
              pointerEvents: "none",
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function ShirtVisualizer() {
  const {
    fabric, collar, cuffs,
    monogram, monogramX, monogramY, monogramSize,
    setMonogramPosition,
  } = useShirtStore();

  const shirtRef = useRef<HTMLDivElement>(null);

  const fColor = fabricColor(fabric);

  const badgeText = [
    collar ? COLLAR_LABELS[collar] : null,
    cuffs
      ? cuffs === "french" || cuffs === "double"
        ? "Fransız Manşet"
        : "Tek Düğme"
      : null,
  ]
    .filter(Boolean)
    .join("  ·  ");

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">

      {/* ── Köşe noktaları ── */}
      <span className="absolute top-6 left-6  w-1 h-1 rounded-full bg-ge-black/35 z-20 pointer-events-none" />
      <span className="absolute top-6 right-6 w-1 h-1 rounded-full bg-ge-black/35 z-20 pointer-events-none" />
      <span className="absolute bottom-6 left-6  w-1 h-1 rounded-full bg-ge-black/35 z-20 pointer-events-none" />
      <span className="absolute bottom-6 right-6 w-1 h-1 rounded-full bg-ge-black/35 z-20 pointer-events-none" />

      {/* ── Branding ── */}
      <div className="absolute top-6 inset-x-0 flex justify-center z-20 pointer-events-none">
        <span className="text-[9px] tracking-[0.4em] uppercase text-ge-black/50 font-sans font-light">
          Gents Emporium
        </span>
      </div>

      {/* ══════════════════════════════════════════════════════
          Gömlek wrapper
          - bg-transparent: arka plan YOK → siyah kare sorunu çözülüyor
          - isolation: isolate: multiply blend sadece bu div içinde çalışır
          ══════════════════════════════════════════════════════ */}
      <div
        ref={shirtRef}
        className="relative z-10"
        style={{
          width:       "82%",
          maxWidth:    300,
          aspectRatio: "527 / 474",
          isolation:   "isolate",
          background:  "#f3daae",
        }}
      >
        {/* Katman 1 — Gömlek PNG (beyaz, şeffaf arka plan) */}
        <Image
          src="/shirt.png"
          alt="Gömlek görseli"
          fill
          sizes="300px"
          unoptimized
          className="object-contain select-none"
          priority
          style={{ background: "transparent" }}
        />

        {/* Katman 2 — Kumaş rengi (multiply + mask) */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ backgroundColor: fColor }}
          transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
          style={{
            mixBlendMode: "multiply",
            maskImage:    "url('/shirt.png')",
            maskSize:     "contain",
            maskRepeat:   "no-repeat",
            maskPosition: "center",
            // WebKit prefix
            WebkitMaskImage:    "url('/shirt.png')",
            WebkitMaskSize:     "contain",
            WebkitMaskRepeat:   "no-repeat",
            WebkitMaskPosition: "center",
          }}
        />

        {/* Katman 3 — Sürüklenebilir monogram */}
        <DraggableMonogram
          text={monogram}
          fabricColor={fColor}
          x={monogramX}
          y={monogramY}
          size={monogramSize}
          containerRef={shirtRef}
          onPositionChange={setMonogramPosition}
        />
      </div>

      {/* ── Seçim etiketi (yaka + manşet) ── */}
      <AnimatePresence mode="wait">
        {badgeText && (
          <motion.div
            key={badgeText}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.3 }}
            className="absolute top-14 right-6 z-20 pointer-events-none"
          >
            <div
              className="px-3 py-1 rounded-sm"
              style={{
                background:     "rgba(255,255,255,0.65)",
                backdropFilter: "blur(8px)",
                border:         "1px solid rgba(0,0,0,0.08)",
                fontSize:       "8.5px",
                letterSpacing:  "0.2em",
                textTransform:  "uppercase",
                color:          "#222",
                fontFamily:     "var(--font-sans, sans-serif)",
              }}
            >
              {badgeText}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Alt kumaş etiketi ── */}
      <AnimatePresence mode="wait">
        {fabric && (
          <motion.div
            key={fabric}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.35 }}
            className="absolute bottom-7 inset-x-0 flex justify-center z-20 pointer-events-none"
          >
            <span className="text-[9px] font-sans tracking-[0.4em] uppercase text-ge-black/60">
              {FABRIC_LABELS[fabric] ?? fabric}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
