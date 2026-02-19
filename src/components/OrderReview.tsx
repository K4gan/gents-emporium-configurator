"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import ReactConfetti from "react-confetti";
import { useShirtStore } from "@/stores/useShirtStore";
import type {
  FabricOption,
  CollarOption,
  CuffOption,
  PocketOption,
  PlacketOption,
  BottomCutOption,
  ButtonColorOption,
} from "@/types/shirt";

// ─── Renk haritası (thumbnail için) ──────────────────────────────────────────

const FABRIC_COLORS: Record<NonNullable<FabricOption>, string> = {
  poplin:           "#f0f0ed",
  sateen:           "#cddcec",
  linen:            "#1e3a52",
  jersey:           "#d4c5a9",
  "sateen-poplin":  "#bfcfba",
  velvet:           "#5a3e2b",
  "twinn-gabardin": "#9faec0",
};

const FABRIC_LABELS: Record<NonNullable<FabricOption>, string> = {
  poplin:           "AARAU — 100% Cotton",
  sateen:           "ANDIJAN — Easy-Care",
  linen:            "ANZIO — Premium Linen",
  jersey:           "CHESTER — Linen Blend",
  "sateen-poplin":  "Sateen / Poplin",
  velvet:           "Velvet",
  "twinn-gabardin": "Twinn Gabardin",
};

const COLLAR_LABELS: Record<NonNullable<CollarOption>, string> = {
  kent:          "Klasik Yaka",
  cutaway:       "İtalyan (Cutaway)",
  "button-down": "Düğmeli (Button-down)",
  mandarin:      "Mandarin",
  spread:        "Spread",
};

const CUFF_LABELS: Record<NonNullable<CuffOption>, string> = {
  single:      "Klasik Tek Düğme",
  french:      "Fransız (Duble) Manşet",
  double:      "Duble Manşet",
  convertible: "Dönüşümlü Manşet",
};

const POCKET_LABELS: Record<NonNullable<PocketOption>, string> = {
  "Cepsiz":  "Cepsiz",
  "Tek Cep": "Tek Cep",
};

const PLACKET_LABELS: Record<NonNullable<PlacketOption>, string> = {
  "Fransız Pat": "Fransız Pat",
  "Gizli Pat":   "Gizli Pat",
  "Klasik":      "Klasik",
};

const BOTTOM_LABELS: Record<NonNullable<BottomCutOption>, string> = {
  "Pantolon İçi": "Pantolon İçi",
  "Serbest":      "Serbest Etek",
};

const BUTTON_LABELS: Record<NonNullable<ButtonColorOption>, string> = {
  "Sedef Beyaz": "Sedef Beyaz",
  "Koyu Korno":  "Koyu Korno",
};

// ─── Yardımcılar ──────────────────────────────────────────────────────────────

function useWindowSize() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const update = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return size;
}

// ─── Tek bir özet satırı ──────────────────────────────────────────────────────

interface ReviewRowProps {
  label: string;
  value: string | null;
  isLast?: boolean;
}

function ReviewRow({ label, value, isLast }: ReviewRowProps) {
  if (!value) return null;
  return (
    <div
      className={`
        flex items-baseline justify-between py-3
        ${!isLast ? "border-b border-dashed border-gray-200" : ""}
      `}
    >
      <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-ge-gray flex-shrink-0 mr-4">
        {label}
      </span>
      <span className="font-serif text-sm text-ge-black tracking-wide text-right">
        {value}
      </span>
    </div>
  );
}

// ─── Başarı Modalı ────────────────────────────────────────────────────────────

function SuccessModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-ge-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Kart */}
      <motion.div
        className="relative bg-ge-white rounded-[4px] shadow-2xl w-full max-w-sm px-8 py-10 flex flex-col items-center gap-5 text-center"
        initial={{ scale: 0.88, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0, y: 10 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
      >
        {/* Onay dairesi */}
        <motion.div
          className="w-16 h-16 rounded-full bg-ge-bg flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 360, damping: 22, delay: 0.15 }}
        >
          <motion.svg
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.3 }}
            className="w-8 h-8 text-ge-black"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <motion.path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </motion.svg>
        </motion.div>

        {/* Başlık */}
        <div className="flex flex-col gap-2">
          <h3 className="font-serif text-xl text-ge-black font-normal tracking-wide leading-snug">
            Siparişiniz Özel<br />Terzilerimize İletildi
          </h3>
          <p className="font-sans text-[11px] text-ge-gray font-light leading-relaxed tracking-wide">
            Eseriniz en ince detayıyla hayata geçirilmek üzere<br />
            Gentleman's Emporium atölyesine alındı.
          </p>
        </div>

        {/* Referans kodu */}
        <div className="w-full py-3 border border-dashed border-ge-bg rounded-[3px] bg-ge-bg/20">
          <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-ge-gray mb-1">
            Sipariş Referansı
          </p>
          <p className="font-serif text-base text-ge-black tracking-widest">
            GE-{Math.random().toString(36).slice(2, 8).toUpperCase()}
          </p>
        </div>

        {/* Kapat */}
        <button
          onClick={onClose}
          className="
            mt-1 w-full py-3.5 bg-ge-black text-ge-white rounded-[3px]
            font-sans text-[10px] tracking-[0.35em] uppercase
            hover:bg-gray-800 transition-colors duration-200
          "
        >
          Kapat
        </button>
      </motion.div>
    </motion.div>
  );
}

// ─── Ana component ────────────────────────────────────────────────────────────

export default function OrderReview() {
  const {
    fabric, collar, cuffs,
    pocket, placket, bottomCut, buttonColor,
    monogram, bodyProfile, measurements,
    prevStep,
  } = useShirtStore();

  const [celebrating, setCelebrating]   = useState(false);
  const [showModal, setShowModal]        = useState(false);
  const { width, height } = useWindowSize();

  function handleOrder() {
    setCelebrating(true);
    setTimeout(() => setShowModal(true), 600);
  }

  function handleCloseModal() {
    setShowModal(false);
    setCelebrating(false);
  }

  // Özet satırları
  const rows = [
    { label: "Kumaş",       value: fabric      ? FABRIC_LABELS[fabric]           : null },
    { label: "Yaka",        value: collar      ? COLLAR_LABELS[collar]           : null },
    { label: "Manşet",      value: cuffs       ? CUFF_LABELS[cuffs]             : null },
    { label: "Cep",         value: pocket      ? POCKET_LABELS[pocket]          : null },
    { label: "Pat",         value: placket     ? PLACKET_LABELS[placket]        : null },
    { label: "Etek Kesimi", value: bottomCut   ? BOTTOM_LABELS[bottomCut]       : null },
    { label: "Düğme",       value: buttonColor ? BUTTON_LABELS[buttonColor]     : null },
    { label: "Monogram",    value: monogram    ? monogram                        : null },
    { label: "Kalıp",       value: bodyProfile.fit },
  ].filter((r) => r.value !== null);

  const shirtColor = fabric ? FABRIC_COLORS[fabric] : "#f0f0ed";

  return (
    <div className="min-h-screen bg-ge-white flex flex-col">

      {/* Konfeti */}
      {celebrating && (
        <ReactConfetti
          width={width}
          height={height}
          recycle={false}
          numberOfPieces={320}
          gravity={0.22}
          colors={["#f3daae", "#111111", "#888888", "#d4b896", "#ffffff", "#e8d5b7"]}
          style={{ position: "fixed", top: 0, left: 0, zIndex: 100, pointerEvents: "none" }}
          onConfettiComplete={() => setCelebrating(false)}
        />
      )}

      {/* Başarı modalı */}
      <AnimatePresence>
        {showModal && <SuccessModal onClose={handleCloseModal} />}
      </AnimatePresence>

      {/* ── Üst bar: geri + marka ── */}
      <div className="flex items-center justify-between px-6 md:px-12 pt-6 pb-4 border-b border-gray-100 flex-none">
        <button
          onClick={prevStep}
          className="
            flex items-center gap-2
            font-sans text-[10px] tracking-[0.25em] uppercase
            text-ge-gray hover:text-ge-black transition-colors duration-200
          "
        >
          ← Geri
        </button>
        <span className="font-serif text-[11px] tracking-[0.5em] uppercase text-ge-black/40">
          Gentleman's Emporium
        </span>
        <div className="w-12" /> {/* simetri için boş alan */}
      </div>

      {/* ── Ana içerik ── */}
      <div className="flex-1 flex flex-col md:flex-row max-w-4xl mx-auto w-full px-4 md:px-8 py-8 gap-8">

        {/* ──────────────────────────────────────────
            Sol: Gömlek Görseli + Başlık
            ────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-col items-center justify-start gap-5 md:w-56 flex-none"
        >
          {/* Küçük gömlek önizlemesi */}
          <div
            className="relative rounded-[4px] overflow-hidden"
            style={{
              width: 160,
              height: 144,
              background: "#f3daae",
              isolation: "isolate",
              boxShadow: "0 8px 32px rgba(0,0,0,0.10)",
            }}
          >
            <Image
              src="/shirt.png"
              alt="Gömlek önizleme"
              fill
              sizes="160px"
              unoptimized
              className="object-contain"
              style={{ background: "transparent" }}
            />
            {/* Kumaş rengi katmanı */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundColor:    shirtColor,
                mixBlendMode:       "multiply",
                maskImage:          "url('/shirt.png')",
                maskSize:           "contain",
                maskRepeat:         "no-repeat",
                maskPosition:       "center",
                WebkitMaskImage:    "url('/shirt.png')",
                WebkitMaskSize:     "contain",
                WebkitMaskRepeat:   "no-repeat",
                WebkitMaskPosition: "center",
              }}
            />
            {/* Monogram overlay */}
            {monogram && (
              <svg
                viewBox="0 0 300 270"
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{ zIndex: 5 }}
              >
                <text
                  x="105" y="114"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontFamily="'Playfair Display', Georgia, serif"
                  fontSize={monogram.length === 1 ? "9" : monogram.length === 2 ? "7.5" : "6.5"}
                  fontStyle="italic"
                  letterSpacing={monogram.length > 1 ? "2" : "0"}
                  fill="rgba(20,20,20,0.35)"
                >
                  {monogram}
                </text>
              </svg>
            )}
          </div>

          {/* Başlık */}
          <div className="text-center flex flex-col gap-1">
            <h2 className="font-serif text-xl text-ge-black font-normal tracking-wide leading-snug">
              Sizin<br />Şaheseriniz
            </h2>
            <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-ge-gray">
              Your Masterpiece
            </p>
            <p className="mt-2 font-sans text-[8px] tracking-[0.15em] text-ge-black/30">
              {new Date().toLocaleDateString("tr-TR", {
                day: "numeric", month: "long", year: "numeric",
              })}
            </p>
          </div>

          {/* Referans no */}
          <div className="w-full py-2.5 border border-dashed border-ge-bg rounded-[3px] bg-ge-bg/20 text-center">
            <p className="font-sans text-[8px] tracking-[0.2em] uppercase text-ge-gray mb-0.5">
              Sipariş No
            </p>
            <p className="font-serif text-sm text-ge-black tracking-widest">
              GE-{Math.random().toString(36).slice(2, 6).toUpperCase()}
            </p>
          </div>
        </motion.div>

        {/* ──────────────────────────────────────────
            Sağ: Fatura kartı
            ────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="flex-1 flex flex-col gap-0 border border-ge-bg/60 rounded-[4px] overflow-hidden shadow-xl"
        >
          {/* Kart başlık şeridi */}
          <div className="bg-ge-bg/25 px-6 py-4 border-b border-ge-bg/60 flex items-center justify-between">
            <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-ge-gray">
              Sipariş Özeti
            </span>
            <span className="font-sans text-[8px] tracking-[0.2em] uppercase text-ge-black/30">
              Özel Dikim
            </span>
          </div>

          {/* Satır listesi */}
          <div className="flex-1 px-6 py-2 bg-ge-white">
            {rows.map((row, i) => (
              <ReviewRow
                key={row.label}
                label={row.label}
                value={row.value}
                isLast={i === rows.length - 1}
              />
            ))}

            {/* Ölçüler */}
            {measurements && (
              <>
                <div className="border-b border-dashed border-gray-200" />
                <div className="py-3 flex flex-col gap-1">
                  <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-ge-gray">
                    Ölçüler (cm)
                  </span>
                  <div className="flex flex-wrap gap-x-5 gap-y-1 mt-1">
                    {[
                      ["Yaka", measurements.neck],
                      ["Göğüs", measurements.chest],
                      ["Bel", measurements.waist],
                      ["Kol", measurements.sleeve],
                      ["Boy", measurements.length],
                    ].map(([k, v]) => (
                      <span key={String(k)} className="font-sans text-[9px] text-ge-black/60">
                        <span className="text-ge-gray">{k} </span>{v}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Fiyat şeridi */}
          <div className="bg-ge-bg/15 border-t border-ge-bg/60 px-6 py-4 flex items-baseline justify-between">
            <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-ge-gray">
              Toplam
            </span>
            <span className="font-serif text-2xl font-semibold text-ge-black tracking-wide">
              ₺3.450
            </span>
          </div>
        </motion.div>
      </div>

      {/* ── CTA butonu — tam genişlik alta yapışık ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.4 }}
        className="flex-none px-4 md:px-8 pb-8 pt-2 max-w-4xl mx-auto w-full"
      >
        <motion.button
          onClick={handleOrder}
          whileHover={{ backgroundColor: "#1c1c1c" }}
          whileTap={{ scale: 0.985 }}
          className="
            w-full py-5
            bg-ge-black text-ge-white
            rounded-[3px]
            font-sans text-[11px] tracking-[0.45em] uppercase
            flex items-center justify-center gap-3
            cursor-pointer transition-colors duration-200
            shadow-lg
          "
        >
          <span>Üretime Başla</span>
          <span className="text-ge-white/30 font-light">—</span>
          <span>Sepete Ekle</span>
        </motion.button>
      </motion.div>
    </div>
  );
}
