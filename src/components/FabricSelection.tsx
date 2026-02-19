"use client";

import { motion } from "framer-motion";
import { useShirtStore } from "@/stores/useShirtStore";
import type { FabricOption } from "@/types/shirt";

interface FabricItem {
  id: number;
  name: string;
  type: string;
  color: string;
  fabricKey: FabricOption;
}

const FABRICS: FabricItem[] = [
  { id: 1, name: "AARAU",   type: "100% Cotton", color: "#FFFFFF", fabricKey: "poplin"  },
  { id: 2, name: "ANDIJAN", type: "Easy-Care",   color: "#E8F1F2", fabricKey: "sateen"  },
  { id: 3, name: "ANZIO",   type: "Premium",     color: "#1A2E40", fabricKey: "linen"   },
  { id: 4, name: "CHESTER", type: "Linen Blend", color: "#D2B48C", fabricKey: "jersey"  },
];

export default function FabricSelection() {
  const { fabric, setFabric, nextStep } = useShirtStore();

  return (
    <div>
      {/* Başlık */}
      <div className="mb-6 flex flex-col gap-1">
        <span className="text-[10px] tracking-[0.35em] uppercase text-ge-gray font-sans font-light">
          Adım 1 / 4
        </span>
        <h2 className="font-serif text-xl md:text-2xl text-ge-black font-normal tracking-wide">
          Kumaşınızı Seçin
        </h2>
        <p className="mt-1 text-xs text-ge-black/50 font-sans font-light leading-relaxed">
          Her gömlek, seçtiğiniz kumaşın dokusuyla hayat bulur.
        </p>
      </div>

      {/* Kumaş kartları */}
      <div className="grid grid-cols-2 gap-3">
        {FABRICS.map((item) => {
          const isSelected = fabric === item.fabricKey;

          return (
            <motion.button
              key={item.id}
              onClick={() => setFabric(item.fabricKey)}
              animate={{ scale: isSelected ? 1.02 : 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className={`
                relative flex flex-col items-start gap-3
                rounded-sm p-4 text-left bg-transparent
                transition-colors duration-200
                ${isSelected
                  ? "border-2 border-ge-black"
                  : "border border-gray-200 hover:border-ge-black/30"
                }
              `}
            >
              {isSelected && (
                <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-ge-black" />
              )}

              <div
                className="w-12 h-12 rounded-full shadow-inner border border-gray-200/80 flex-shrink-0"
                style={{ backgroundColor: item.color }}
              />

              <div className="flex flex-col gap-0.5">
                <span className="font-serif text-sm font-semibold tracking-wide text-ge-black">
                  {item.name}
                </span>
                <span className="text-[10px] font-sans font-light tracking-widest uppercase text-ge-black/40">
                  {item.type}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* İleri butonu */}
      <motion.button
        onClick={nextStep}
        disabled={!fabric}
        whileHover={fabric ? { backgroundColor: "#374151" } : {}}
        whileTap={fabric ? { scale: 0.98 } : {}}
        className={`
          mt-8 w-full flex items-center justify-between
          px-7 py-4 bg-ge-black text-ge-white rounded-[3px]
          font-sans text-[10px] tracking-[0.4em] uppercase
          transition-colors duration-200
          ${!fabric ? "opacity-35 cursor-not-allowed" : "cursor-pointer"}
        `}
      >
        <span>Yaka Seçimine İlerle</span>
        <span className="text-ge-white/60 text-xs">→</span>
      </motion.button>
    </div>
  );
}
