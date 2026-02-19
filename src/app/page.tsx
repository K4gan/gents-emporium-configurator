"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useShirtStore } from "@/stores/useShirtStore";
import { slideVariants } from "@/lib/animations";
import Stepper from "@/components/Stepper";
import FabricSelection from "@/components/FabricSelection";
import CollarSelection from "@/components/CollarSelection";
import CuffsSelection from "@/components/CuffsSelection";
import ConfiguratorFooter from "@/components/ConfiguratorFooter";
import ShirtVisualizer from "@/components/ShirtVisualizer";
import FineDetailsSelection from "@/components/FineDetailsSelection";
import SmartSizeSelection from "@/components/SmartSizeSelection";
import OrderReview from "@/components/OrderReview";

function StepContent({ step }: { step: number }) {
  switch (step) {
    case 1: return <FabricSelection />;
    case 2: return <CollarSelection />;
    case 3: return <CuffsSelection />;
    case 4: return <FineDetailsSelection />;
    case 5: return <SmartSizeSelection />;
    default: return null;
  }
}

export default function Home() {
  const { step, direction } = useShirtStore();

  return (
    <div className="h-screen overflow-hidden flex flex-col md:flex-row bg-ge-bg">

      {/* ── Üst / Sol: Görsel Alanı ── */}
      <section className="
        relative flex-none
        h-[45vh] md:h-full md:w-1/2
        bg-ge-bg
      ">
        <ShirtVisualizer />
      </section>

      {/* ── Alt / Sağ: Kontrol Paneli ── */}
      {/*
        flex flex-col + overflow-hidden burada:
          - scrollable alan flex-1 overflow-y-auto ile orta bölümde
          - ConfiguratorFooter flex-none ile her zaman altta sabit
      */}
      <section className="
        relative flex-1 flex flex-col
        -mt-4 md:mt-0
        rounded-t-3xl md:rounded-none
        overflow-hidden
        bg-ge-white
        shadow-lg md:shadow-none
        md:w-1/2 md:h-full
        md:border-l md:border-gray-200
      ">
        {/* Mobil sürükleme çubuğu */}
        <div className="md:hidden flex-none flex justify-center pt-3 pb-1">
          <div className="w-10 h-0.5 rounded-full bg-[#E5E5E5]" />
        </div>

        {/* Kaydırılabilir içerik alanı */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-6 pt-5 pb-6 md:px-10 md:pt-10">
            <Stepper />

            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={step}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="visible"
                  exit="exit"
                >
                  <StepContent step={step} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Yapışık footer — her zaman panelin en altında */}
        <ConfiguratorFooter />
      </section>

      {/* ══════════════════════════════════════════════════════════
          Adım 6 — Tam Ekran Lüks Fatura Overlay
          Sayfa üzerinden yavaşça yukarı süzülür
          ══════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {step === 6 && (
          <motion.div
            key="order-review-overlay"
            className="fixed inset-0 z-50 flex flex-col bg-ge-white overflow-hidden"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 220, damping: 30 }}
          >
            <div className="flex-1 overflow-y-auto">
              <OrderReview />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
