"use client";

import { motion } from "framer-motion";
import { useShirtStore } from "@/stores/useShirtStore";
import type { CuffOption } from "@/types/shirt";

interface CuffItem {
  id: number;
  name: string;
  description: string;
  cuffKey: CuffOption;
  symbol: string;
}

const CUFFS: CuffItem[] = [
  {
    id: 1,
    name: "Klasik Tek Düğme",
    description: "Tek — Gündelik ve iş hayatı için ideal sadelik",
    cuffKey: "single",
    symbol: "I",
  },
  {
    id: 2,
    name: "Fransız (Duble) Manşet",
    description: "Kol düğmesiyle tamamlanan sofistike zarafet",
    cuffKey: "french",
    symbol: "II",
  },
];

export default function CuffsSelection() {
  const { cuffs, setCuffs, nextStep, prevStep } = useShirtStore();

  return (
    <div>
      {/* Başlık */}
      <div className="mb-6 flex flex-col gap-1">
        <span className="text-[10px] tracking-[0.35em] uppercase text-ge-gray font-sans font-light">
          Adım 3 / 4
        </span>
        <h2 className="font-serif text-xl md:text-2xl text-ge-black font-normal tracking-wide">
          Manşetinizi Seçin
        </h2>
        <p className="mt-1 text-xs text-ge-black/50 font-sans font-light leading-relaxed">
          Manşet detayı, gömlеğin son dokunuşunu ve kişiliğini tamamlar.
        </p>
      </div>

      {/* Manşet seçenekleri */}
      <div className="flex flex-col gap-2">
        {CUFFS.map((item) => {
          const isSelected = cuffs === item.cuffKey;

          return (
            <motion.button
              key={item.id}
              onClick={() => setCuffs(item.cuffKey)}
              animate={{ scale: isSelected ? 1.01 : 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className={`
                relative flex items-center gap-4
                w-full px-5 py-4 text-left rounded-[3px]
                transition-colors duration-200
                ${isSelected
                  ? "border-2 border-ge-black bg-ge-black/[0.03]"
                  : "border border-gray-200 bg-transparent hover:border-ge-black/30"
                }
              `}
            >
              {/* Sol ikon dairesi */}
              <div
                className={`
                  flex-shrink-0 w-10 h-10 rounded-full
                  flex items-center justify-center
                  border transition-colors duration-200
                  ${isSelected
                    ? "border-ge-black text-ge-black"
                    : "border-gray-200 text-ge-gray"
                  }
                `}
              >
                <span className="font-serif text-xs font-semibold tracking-widest">
                  {item.symbol}
                </span>
              </div>

              {/* Metin */}
              <div className="flex-1 flex flex-col gap-0.5">
                <span
                  className={`
                    font-serif text-sm tracking-wide transition-colors duration-200
                    ${isSelected ? "text-ge-black font-semibold" : "text-ge-black font-normal"}
                  `}
                >
                  {item.name}
                </span>
                <span className="text-[10px] font-sans font-light tracking-wide text-ge-black/40">
                  {item.description}
                </span>
              </div>

              {/* Sağ chevron */}
              <svg
                className={`
                  flex-shrink-0 w-3.5 h-3.5 transition-colors duration-200
                  ${isSelected ? "text-ge-black" : "text-gray-300"}
                `}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          );
        })}
      </div>

      {/* Navigasyon */}
      <div className="mt-8 flex items-center gap-3">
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
          disabled={!cuffs}
          whileHover={cuffs ? { backgroundColor: "#374151" } : {}}
          whileTap={cuffs ? { scale: 0.98 } : {}}
          className={`
            flex-1 flex items-center justify-between
            px-7 py-4
            bg-ge-black text-ge-white rounded-[3px]
            font-sans text-[10px] tracking-[0.4em] uppercase
            transition-colors duration-200
            ${!cuffs ? "opacity-35 cursor-not-allowed" : "cursor-pointer"}
          `}
        >
          <span>İnce Detaylara İlerle</span>
          <span className="text-ge-white/60 text-xs">→</span>
        </motion.button>
      </div>
    </div>
  );
}
