"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useShirtStore } from "@/stores/useShirtStore";

const TOTAL = 6;

const STEP_LABELS: Record<number, string> = {
  1: "Kumaş Seçimi",
  2: "Yaka Seçimi",
  3: "Manşet Seçimi",
  4: "İnce Detaylar",
  5: "Ölçü Profili",
  6: "Sipariş Özeti",
};

export default function Stepper() {
  const { step } = useShirtStore();

  const progressPct = ((step - 1) / (TOTAL - 1)) * 100;

  return (
    <div className="mb-8 flex flex-col gap-2.5">

      {/* ── İlerleme çubuğu ── */}
      <div className="relative w-full h-px bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          className="absolute left-0 top-0 h-full bg-ge-black origin-left"
          animate={{ width: `${progressPct}%` }}
          transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* ── Aktif adım etiketi ── */}
      <div className="flex items-center justify-between">
        <AnimatePresence mode="wait">
          <motion.span
            key={step}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="font-sans text-[9px] tracking-[0.4em] uppercase text-ge-black"
          >
            {step} / {TOTAL}&nbsp;&nbsp;—&nbsp;&nbsp;{STEP_LABELS[step]}
          </motion.span>
        </AnimatePresence>

        {/* Sağ taraf: tamamlanan yüzde */}
        <span className="font-sans text-[9px] tracking-[0.2em] text-ge-gray tabular-nums">
          {Math.round(progressPct)}%
        </span>
      </div>
    </div>
  );
}
