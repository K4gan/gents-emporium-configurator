"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useShirtStore } from "@/stores/useShirtStore";
import type {
  PocketOption,
  PlacketOption,
  BottomCutOption,
  ButtonColorOption,
} from "@/types/shirt";

// ─── Veri ────────────────────────────────────────────────────────────────────

const POCKET_OPTIONS: { value: PocketOption; desc: string }[] = [
  { value: "Cepsiz",  desc: "Temiz, minimalist siluet" },
  { value: "Tek Cep", desc: "Sol göğüste tek yama cep" },
];

const PLACKET_OPTIONS: { value: PlacketOption; desc: string }[] = [
  { value: "Klasik",      desc: "Görünür dikiş, geleneksel yapı" },
  { value: "Fransız Pat", desc: "Düğmeler gizli, pürüzsüz ön yüz" },
  { value: "Gizli Pat",   desc: "Düğmeler tamamen saklı, ultra minimal" },
];

const BOTTOM_CUT_OPTIONS: { value: BottomCutOption; desc: string }[] = [
  { value: "Pantolon İçi", desc: "Uzun etek, pantolona düzgün yerleşir" },
  { value: "Serbest",      desc: "Kısa yuvarlak etek, dışarıda taşınır" },
];

const BUTTON_COLOR_OPTIONS: { value: ButtonColorOption; desc: string; swatch: string }[] = [
  { value: "Sedef Beyaz", desc: "Doğal sedef, ince parlaklık",   swatch: "#F8F4EC" },
  { value: "Koyu Korno",  desc: "Doğal boynuz, sıcak koyu ton", swatch: "#3B2A1A" },
];

// ─── Yardımcı: genel seçim butonu ────────────────────────────────────────────

interface OptionButtonProps {
  label:    string;
  desc:     string;
  selected: boolean;
  onClick:  () => void;
  swatch?:  string;
}

function OptionButton({ label, desc, selected, onClick, swatch }: OptionButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.985 }}
      className={`
        relative flex items-center gap-4 w-full
        px-5 py-4 text-left rounded-[3px]
        border transition-all duration-200 cursor-pointer
        ${selected
          ? "bg-ge-black border-ge-black text-ge-white"
          : "bg-ge-white border-gray-200 text-ge-black hover:border-ge-black/25 hover:bg-ge-bg/15"
        }
      `}
    >
      {/* Renk swatchi (sadece düğme rengi grubu için) */}
      {swatch && (
        <span
          className={`
            flex-shrink-0 w-6 h-6 rounded-full border
            ${selected ? "border-ge-white/40" : "border-gray-200"}
          `}
          style={{ backgroundColor: swatch }}
        />
      )}

      {/* Seçim göstergesi (swatch yoksa) */}
      {!swatch && (
        <span
          className={`
            flex-shrink-0 w-2 h-2 rounded-full transition-all duration-200
            ${selected ? "bg-ge-white" : "bg-gray-200"}
          `}
        />
      )}

      {/* Metin */}
      <div className="flex-1 flex flex-col gap-0.5">
        <span className={`
          font-serif text-sm tracking-wide font-normal
          ${selected ? "text-ge-white" : "text-ge-black"}
        `}>
          {label}
        </span>
        <span className={`
          font-sans text-[10px] font-light tracking-wide leading-relaxed
          ${selected ? "text-ge-white/60" : "text-ge-black/40"}
        `}>
          {desc}
        </span>
      </div>

      {/* Seçim onay işareti */}
      {selected && (
        <motion.svg
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className="flex-shrink-0 w-4 h-4 text-ge-white/70"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </motion.svg>
      )}
    </motion.button>
  );
}

// ─── Grup başlığı ─────────────────────────────────────────────────────────────

function GroupLabel({ number, title, completed }: { number: number; title: string; completed: boolean }) {
  return (
    <div className="flex items-center gap-2.5 mb-3">
      <span className={`
        flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center
        font-sans text-[9px] font-medium transition-colors duration-300
        ${completed
          ? "bg-ge-black text-ge-white"
          : "bg-gray-100 text-ge-gray"
        }
      `}>
        {completed ? "✓" : number}
      </span>
      <span className={`
        font-sans text-[10px] tracking-[0.3em] uppercase transition-colors duration-300
        ${completed ? "text-ge-black" : "text-ge-gray"}
      `}>
        {title}
      </span>
    </div>
  );
}

// ─── Ana component ────────────────────────────────────────────────────────────

export default function FineDetailsSelection() {
  const {
    pocket, placket, bottomCut, buttonColor,
    monogram, monogramSize,
    setPocket, setPlacket, setBottomCut, setButtonColor,
    setMonogram, setMonogramSize,
    nextStep, prevStep,
  } = useShirtStore();

  const allSelected = !!pocket && !!placket && !!bottomCut && !!buttonColor;

  return (
    <div className="flex flex-col gap-7">

      {/* ── Başlık ── */}
      <div className="flex flex-col gap-1">
        <span className="text-[10px] tracking-[0.35em] uppercase text-ge-gray font-sans font-light">
          Adım 4 / 5
        </span>
        <h2 className="font-serif text-xl md:text-2xl text-ge-black font-normal tracking-wide">
          İnce Detaylar
        </h2>
        <p className="mt-1 text-xs text-ge-black/50 font-sans font-light leading-relaxed">
          Her detay, gömlеğinizi eşsiz kılan imzanızdır.
        </p>
      </div>

      {/* ── İnce ayraç ── */}
      <div className="h-px bg-gray-100" />

      {/* ══ GRUP 1: Cep ══ */}
      <div>
        <GroupLabel number={1} title="Cep" completed={!!pocket} />
        <div className="flex flex-col gap-2">
          {POCKET_OPTIONS.map((opt) => (
            <OptionButton
              key={opt.value}
              label={opt.value!}
              desc={opt.desc}
              selected={pocket === opt.value}
              onClick={() => setPocket(opt.value)}
            />
          ))}
        </div>
      </div>

      {/* ══ GRUP 2: Pat ══ */}
      <div>
        <GroupLabel number={2} title="Pat (Ön Kapama)" completed={!!placket} />
        <div className="flex flex-col gap-2">
          {PLACKET_OPTIONS.map((opt) => (
            <OptionButton
              key={opt.value}
              label={opt.value!}
              desc={opt.desc}
              selected={placket === opt.value}
              onClick={() => setPlacket(opt.value)}
            />
          ))}
        </div>
      </div>

      {/* ══ GRUP 3: Etek Kesimi ══ */}
      <div>
        <GroupLabel number={3} title="Etek Kesimi" completed={!!bottomCut} />
        <div className="flex flex-col gap-2">
          {BOTTOM_CUT_OPTIONS.map((opt) => (
            <OptionButton
              key={opt.value}
              label={opt.value!}
              desc={opt.desc}
              selected={bottomCut === opt.value}
              onClick={() => setBottomCut(opt.value)}
            />
          ))}
        </div>
      </div>

      {/* ══ GRUP 4: Düğme Rengi ══ */}
      <div>
        <GroupLabel number={4} title="Düğme Rengi" completed={!!buttonColor} />
        <div className="flex flex-col gap-2">
          {BUTTON_COLOR_OPTIONS.map((opt) => (
            <OptionButton
              key={opt.value}
              label={opt.value!}
              desc={opt.desc}
              selected={buttonColor === opt.value}
              onClick={() => setButtonColor(opt.value)}
              swatch={opt.swatch}
            />
          ))}
        </div>
      </div>

      {/* ══ GRUP 5: Monogram (opsiyonel) ══ */}
      <div>
        <GroupLabel number={5} title="Monogram (Opsiyonel)" completed={monogram.length > 0} />

        {/* Önizleme + input */}
        <div className="flex items-stretch gap-3">

          {/* Büyük harf önizlemesi */}
          <div className="
            flex-shrink-0 w-20 flex items-center justify-center
            border border-gray-200 rounded-[3px] bg-ge-bg/30
          ">
            <AnimatePresence mode="wait">
              {monogram ? (
                <motion.span
                  key={monogram}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="font-serif text-xl text-ge-black tracking-widest italic select-none"
                >
                  {monogram}
                </motion.span>
              ) : (
                <motion.span
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="font-serif text-2xl text-ge-black/15 italic select-none"
                >
                  —
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          {/* Input alanı */}
          <div className="flex-1 flex flex-col gap-2">
            <div className="relative">
              <input
                type="text"
                value={monogram}
                onChange={(e) => setMonogram(e.target.value)}
                maxLength={3}
                placeholder="Örn: MKA"
                className="
                  w-full px-4 py-4 pr-10
                  border border-gray-200 rounded-[3px]
                  bg-ge-white text-ge-black
                  font-serif text-base tracking-[0.4em] uppercase italic
                  placeholder:font-sans placeholder:not-italic placeholder:tracking-wide
                  placeholder:text-ge-black/25 placeholder:text-xs
                  focus:outline-none focus:border-ge-black
                  transition-colors duration-200
                "
              />
              {/* Karakter sayacı */}
              <span className="
                absolute right-3 top-1/2 -translate-y-1/2
                font-sans text-[9px] text-ge-black/30
              ">
                {monogram.length}/3
              </span>
            </div>

            <p className="text-[10px] font-sans text-ge-black/35 leading-relaxed">
              Gömlеğin sol göğsüne nakış. Baş harflerinizi girin — en fazla 3 karakter.
            </p>
          </div>
        </div>

        {/* Boyut + konum kontrolü */}
        {monogram.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 flex items-center justify-between
              px-4 py-3 border border-gray-100 rounded-[3px] bg-ge-bg/10"
          >
            {/* Sol: boyut etiketi */}
            <span className="font-sans text-[9px] tracking-[0.25em] uppercase text-ge-black/40">
              Boyut
            </span>

            {/* Orta: − önizleme + → */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMonogramSize(monogramSize - 1)}
                disabled={monogramSize <= 1}
                className="
                  w-7 h-7 flex items-center justify-center
                  border border-gray-200 rounded-[3px]
                  font-sans text-sm text-ge-black/60
                  hover:border-ge-black hover:text-ge-black
                  disabled:opacity-25 disabled:cursor-not-allowed
                  transition-all duration-150
                "
              >
                −
              </button>

              {/* Canlı önizleme */}
              <div className="w-12 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={monogramSize}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.15 }}
                    className="font-serif italic text-ge-black/70 select-none"
                    style={{ fontSize: [8,12,17,23,30][monogramSize - 1] }}
                  >
                    {monogram[0]}
                  </motion.span>
                </AnimatePresence>
              </div>

              <button
                onClick={() => setMonogramSize(monogramSize + 1)}
                disabled={monogramSize >= 5}
                className="
                  w-7 h-7 flex items-center justify-center
                  border border-gray-200 rounded-[3px]
                  font-sans text-sm text-ge-black/60
                  hover:border-ge-black hover:text-ge-black
                  disabled:opacity-25 disabled:cursor-not-allowed
                  transition-all duration-150
                "
              >
                +
              </button>
            </div>

            {/* Sağ: sürükleme ipucu */}
            <span className="font-sans text-[9px] text-ge-black/30 leading-relaxed text-right">
              Görselde<br />sürükle
            </span>
          </motion.div>
        )}

        {/* Monogram silme butonu */}
        <AnimatePresence>
          {monogram.length > 0 && (
            <motion.button
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              onClick={() => setMonogram("")}
              className="
                mt-2 text-[10px] font-sans tracking-[0.25em] uppercase
                text-ge-black/35 hover:text-ge-black
                transition-colors duration-200 underline underline-offset-2
              "
            >
              Monogramı Kaldır
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* ── Navigasyon ── */}
      <div className="flex items-center gap-3 pt-1">
        <button
          onClick={prevStep}
          className="
            px-5 py-4 rounded-[3px]
            border border-gray-200
            font-sans text-[10px] tracking-[0.3em] uppercase text-ge-gray
            hover:border-ge-black hover:text-ge-black
            transition-colors duration-200
          "
        >
          ←
        </button>

        <motion.button
          onClick={nextStep}
          disabled={!allSelected}
          whileHover={allSelected ? { backgroundColor: "#374151" } : {}}
          whileTap={allSelected ? { scale: 0.98 } : {}}
          className={`
            flex-1 flex items-center justify-between
            px-7 py-4
            bg-ge-black text-ge-white rounded-[3px]
            font-sans text-[10px] tracking-[0.4em] uppercase
            transition-colors duration-200
            ${!allSelected ? "opacity-35 cursor-not-allowed" : "cursor-pointer"}
          `}
        >
          <span>Ölçü Profiline İlerle</span>
          <span className="text-ge-white/60 text-xs">→</span>
        </motion.button>
      </div>
    </div>
  );
}
