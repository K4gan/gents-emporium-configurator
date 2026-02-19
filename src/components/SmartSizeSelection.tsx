"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useShirtStore } from "@/stores/useShirtStore";
import type {
  ChestShape,
  BellyShape,
  FitPreference,
  Measurements,
} from "@/types/shirt";

// ─── Sabitler ────────────────────────────────────────────────────────────────

const HEIGHT_MIN = 155;
const HEIGHT_MAX = 205;
const WEIGHT_MIN = 50;
const WEIGHT_MAX = 130;

const CHEST_SHAPES: ChestShape[]     = ["Zayıf", "Normal", "Atletik", "Geniş"];
const BELLY_SHAPES: BellyShape[]     = ["Düz", "Hafif Göbekli", "Göbekli"];
const FIT_OPTIONS:  FitPreference[]  = ["Slim Fit", "Regular Fit", "Comfort Fit"];

// ─── Slider doluluk yüzdesi ───────────────────────────────────────────────────

function fillPct(value: number, min: number, max: number): number {
  return Math.round(((value - min) / (max - min)) * 100);
}

// ─── AnimatedNumber — rakam her değiştiğinde blur+fade geçişi ────────────────

function AnimatedNumber({ value, unit }: { value: number | null; unit?: string }) {
  if (value === null) return <span className="text-gray-300">—</span>;

  return (
    <span className="relative inline-flex items-baseline gap-0.5">
      <AnimatePresence mode="wait">
        <motion.span
          key={value}
          initial={{ opacity: 0, y: -8, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0,  filter: "blur(0px)" }}
          exit={{    opacity: 0, y:  8,  filter: "blur(6px)" }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="font-serif text-[22px] font-normal text-ge-black leading-none"
        >
          {value}
        </motion.span>
      </AnimatePresence>
      {unit && (
        <span className="font-sans text-[10px] text-ge-gray tracking-wide">
          {unit}
        </span>
      )}
    </span>
  );
}

// ─── Tek slider satırı ────────────────────────────────────────────────────────

interface SliderRowProps {
  label: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  onChange: (v: number) => void;
}

function SliderRow({ label, value, min, max, unit, onChange }: SliderRowProps) {
  const pct = fillPct(value, min, max);

  return (
    <div className="flex flex-col gap-2">
      {/* Başlık + değer */}
      <div className="flex items-baseline justify-between">
        <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-ge-gray">
          {label}
        </span>
        <span className="font-serif text-base text-ge-black">
          {value}
          <span className="font-sans text-[10px] text-ge-gray ml-0.5">{unit}</span>
        </span>
      </div>

      {/* Slider */}
      <input
        type="range"
        min={min}
        max={max}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="luxury-slider w-full"
        style={{
          background: `linear-gradient(to right,
            #111111 0%,
            #111111 ${pct}%,
            #e5e7eb ${pct}%,
            #e5e7eb 100%
          )`,
        }}
      />

      {/* Min/max etiketleri */}
      <div className="flex justify-between">
        <span className="font-sans text-[9px] text-ge-black/30">{min} {unit}</span>
        <span className="font-sans text-[9px] text-ge-black/30">{max} {unit}</span>
      </div>
    </div>
  );
}

// ─── Seçim butonu ─────────────────────────────────────────────────────────────

interface OptionButtonProps {
  label: string;
  selected: boolean;
  onClick: () => void;
}

function OptionButton({ label, selected, onClick }: OptionButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      className={`
        relative py-2.5 px-2 text-center rounded-[3px]
        border transition-all duration-200 cursor-pointer
        font-sans text-[10px] tracking-[0.15em] uppercase leading-tight
        ${selected
          ? "border-ge-black bg-ge-white text-ge-black"
          : "border-gray-200 bg-ge-white text-ge-gray hover:border-ge-black/30 hover:text-ge-black/70"
        }
      `}
    >
      {/* Seçim noktası */}
      {selected && (
        <motion.span
          layoutId={undefined}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-1.5 right-1.5 w-1 h-1 rounded-full bg-ge-black"
        />
      )}
      {label}
    </motion.button>
  );
}

// ─── Ölçü sonuç satırı ────────────────────────────────────────────────────────

interface MeasurementRowProps {
  label:  string;
  value:  number | null;
  detail: string;
}

function MeasurementRow({ label, value, detail }: MeasurementRowProps) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
      <div className="flex flex-col gap-0.5">
        <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-ge-gray">
          {label}
        </span>
        <span className="font-sans text-[9px] text-ge-black/30 font-light">
          {detail}
        </span>
      </div>
      <AnimatedNumber value={value} unit="cm" />
    </div>
  );
}

// ─── Ana component ────────────────────────────────────────────────────────────

export default function SmartSizeSelection() {
  const { bodyProfile, measurements, setBodyProfile, prevStep, nextStep } = useShirtStore();
  const { height, weight, chestShape, bellyShape, fit } = bodyProfile;

  // İlk render'da ölçüleri hesapla (measurements null ise)
  useEffect(() => {
    setBodyProfile({});
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const m: Partial<Measurements> = measurements ?? {};

  return (
    <div className="flex flex-col gap-8">

      {/* ── Başlık ── */}
      <div className="flex flex-col gap-1">
        <span className="text-[10px] tracking-[0.35em] uppercase text-ge-gray font-sans font-light">
          Adım 5 / 5
        </span>
        <h2 className="font-serif text-xl md:text-2xl text-ge-black font-normal tracking-wide">
          Ölçü Profiliniz
        </h2>
        <p className="mt-1 text-xs text-ge-black/50 font-sans font-light leading-relaxed">
          Değerleri ayarlayın, ölçüleriniz anlık hesaplanır.
        </p>
      </div>

      {/* ══ BÖLÜM 1: Boy / Kilo Slider'ları ══ */}
      <div className="flex flex-col gap-6">
        <SliderRow
          label="Boy"
          value={height}
          min={HEIGHT_MIN}
          max={HEIGHT_MAX}
          unit="cm"
          onChange={(v) => setBodyProfile({ height: v })}
        />
        <SliderRow
          label="Kilo"
          value={weight}
          min={WEIGHT_MIN}
          max={WEIGHT_MAX}
          unit="kg"
          onChange={(v) => setBodyProfile({ weight: v })}
        />
      </div>

      {/* ── İnce ayraç ── */}
      <div className="h-px bg-gray-100" />

      {/* ══ BÖLÜM 2: Vücut Tipi Seçimi ══ */}
      <div className="flex flex-col gap-5">

        {/* Göğüs yapısı */}
        <div className="flex flex-col gap-2">
          <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-ge-gray">
            Göğüs Yapısı
          </span>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {CHEST_SHAPES.map((shape) => (
              <OptionButton
                key={shape}
                label={shape}
                selected={chestShape === shape}
                onClick={() => setBodyProfile({ chestShape: shape })}
              />
            ))}
          </div>
        </div>

        {/* Göbek yapısı */}
        <div className="flex flex-col gap-2">
          <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-ge-gray">
            Karın Yapısı
          </span>
          <div className="grid grid-cols-3 gap-2">
            {BELLY_SHAPES.map((shape) => (
              <OptionButton
                key={shape}
                label={shape}
                selected={bellyShape === shape}
                onClick={() => setBodyProfile({ bellyShape: shape })}
              />
            ))}
          </div>
        </div>

        {/* Kalıp tercihi */}
        <div className="flex flex-col gap-2">
          <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-ge-gray">
            Kalıp Tercihi
          </span>
          <div className="grid grid-cols-3 gap-2">
            {FIT_OPTIONS.map((option) => (
              <OptionButton
                key={option}
                label={option}
                selected={fit === option}
                onClick={() => setBodyProfile({ fit: option })}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── İnce ayraç ── */}
      <div className="h-px bg-gray-100" />

      {/* ══ BÖLÜM 3: Canlı Sonuç Kutusu ══ */}
      <div className="rounded-[4px] border border-gray-200 overflow-hidden">

        {/* Kart başlığı */}
        <div className="px-5 py-3 bg-ge-bg/30 border-b border-gray-200 flex items-center justify-between">
          <span className="font-sans text-[9px] tracking-[0.4em] uppercase text-ge-gray">
            Hesaplanan Ölçüler
          </span>
          <span className="font-sans text-[9px] tracking-[0.2em] uppercase text-ge-gray">
            {fit}
          </span>
        </div>

        {/* Ölçüler */}
        <div className="px-5">
          <MeasurementRow
            label="Yaka"
            value={m.neck ?? null}
            detail="Boyun çevresi"
          />
          <MeasurementRow
            label="Göğüs"
            value={m.chest ?? null}
            detail={`Göğüs çevresi · ${chestShape}`}
          />
          <MeasurementRow
            label="Bel"
            value={m.waist ?? null}
            detail={`Bel çevresi · ${bellyShape}`}
          />
          <MeasurementRow
            label="Kol Boyu"
            value={m.sleeve ?? null}
            detail="Omuzdan bilekte"
          />
          <MeasurementRow
            label="Gömlek Boyu"
            value={m.length ?? null}
            detail="Yakadan ete"
          />
        </div>
      </div>

      {/* ── Navigasyon ── */}
      <div className="flex items-center gap-3">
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
          whileHover={{ backgroundColor: "#374151" }}
          whileTap={{ scale: 0.98 }}
          className="
            flex-1 flex items-center justify-between
            px-7 py-4
            bg-ge-black text-ge-white rounded-[3px]
            font-sans text-[10px] tracking-[0.4em] uppercase
            cursor-pointer transition-colors duration-200
          "
        >
          <span>Siparişi İncele</span>
          <span className="text-ge-white/60 text-xs">→</span>
        </motion.button>
      </div>
    </div>
  );
}
