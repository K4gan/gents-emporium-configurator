"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useShirtStore } from "@/stores/useShirtStore";
import type { FabricOption, CollarOption, CuffOption } from "@/types/shirt";

const FABRIC_LABELS: Record<NonNullable<FabricOption>, string> = {
  poplin:            "AARAU",
  sateen:            "ANDIJAN",
  linen:             "ANZIO",
  jersey:            "CHESTER",
  "sateen-poplin":   "Sateen/Poplin",
  velvet:            "Velvet",
  "twinn-gabardin":  "Twinn Gabardin",
};

const COLLAR_LABELS: Record<NonNullable<CollarOption>, string> = {
  kent:          "Klasik Yaka",
  cutaway:       "İtalyan Yaka",
  "button-down": "Düğmeli Yaka",
  mandarin:      "Mandarin Yaka",
  spread:        "Spread Yaka",
};

const CUFF_LABELS: Record<NonNullable<CuffOption>, string> = {
  single:      "Klasik Manşet",
  french:      "Fransız Manşet",
  double:      "Duble Manşet",
  convertible: "Dönüşümlü Manşet",
};

function buildSummary(
  fabric: FabricOption,
  collar: CollarOption,
  cuffs: CuffOption
): string {
  const parts: string[] = [];
  if (fabric) parts.push(FABRIC_LABELS[fabric]);
  if (collar) parts.push(COLLAR_LABELS[collar]);
  if (cuffs)  parts.push(CUFF_LABELS[cuffs]);
  return parts.join("  •  ");
}

export default function ConfiguratorFooter() {
  const { step, fabric, collar, cuffs, pocket, placket, bottomCut, buttonColor, nextStep } = useShirtStore();

  const summary    = buildSummary(fabric, collar, cuffs);
  const showCta    = step === 4 && !!pocket && !!placket && !!bottomCut && !!buttonColor;
  const hasSummary = !!summary;

  return (
    <div className="relative flex-none">
      {/* Yukarı gradient fade */}
      <div
        className="absolute inset-x-0 -top-8 h-8 pointer-events-none"
        style={{ background: "linear-gradient(to top, #ffffff, transparent)" }}
      />

      <div className="bg-ge-white border-t border-gray-200 px-6 py-4 md:px-10">

        {/* Seçim özeti */}
        <AnimatePresence>
          {hasSummary && (
            <motion.p
              key="summary"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="mb-3 text-[9px] font-sans font-light tracking-[0.25em] uppercase text-ge-gray leading-relaxed truncate"
            >
              {summary}
            </motion.p>
          )}
        </AnimatePresence>

        <div className="flex items-center justify-between gap-4">

          {/* Fiyat */}
          <div className="flex flex-col gap-0.5">
            <span className="text-[9px] font-sans font-light tracking-[0.25em] uppercase text-ge-gray">
              Tahmini Fiyat
            </span>
            <span className="font-serif text-lg font-normal text-ge-black tracking-wide">
              ₺3.450
            </span>
          </div>

          {/* CTA butonu */}
          <AnimatePresence>
            {showCta && (
              <motion.button
                key="cta"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                whileHover={{ backgroundColor: "#374151" }}
                whileTap={{ scale: 0.97 }}
                onClick={nextStep}
                className="
                  flex items-center gap-3
                  bg-ge-black text-ge-white
                  px-6 py-3.5 rounded-[3px]
                  font-sans text-[9px] tracking-[0.35em] uppercase
                  whitespace-nowrap cursor-pointer
                  transition-colors duration-200
                "
              >
                Ölçü Profiline Geç
                <span className="text-ge-white/60 text-xs">→</span>
              </motion.button>
            )}
          </AnimatePresence>

          {/* İpucu */}
          {!showCta && (
            <span className="text-[9px] font-sans font-light tracking-[0.2em] uppercase text-gray-300">
              {step < 4 ? `${4 - step} adım kaldı` : "Detayları tamamlayın"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
