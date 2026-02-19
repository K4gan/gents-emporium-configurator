import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { BodyProfile, ShirtStore, ShirtState } from "@/types/shirt";
import { calculateMeasurements } from "@/lib/measurements";

const TOTAL_STEPS = 6;

// ─── Varsayılan vücut profili ────────────────────────────────────────────────

const DEFAULT_BODY_PROFILE: BodyProfile = {
  height:     175,
  weight:     75,
  chestShape: "Normal",
  bellyShape: "Düz",
  fit:        "Slim Fit",
};

// ─── İlk state ───────────────────────────────────────────────────────────────

const initialState: ShirtState = {
  step:        1,
  direction:   1,
  fabric:      null,
  collar:      null,
  cuffs:       null,
  pocket:      null,
  placket:     null,
  bottomCut:   null,
  buttonColor: null,
  monogram:     "",
  monogramX:    35,
  monogramY:    42,
  monogramSize: 2,
  bodyProfile:  DEFAULT_BODY_PROFILE,
  measurements: null,
};

// ─── Store ───────────────────────────────────────────────────────────────────

export const useShirtStore = create<ShirtStore>()(
  devtools(
    (set) => ({
      ...initialState,

      // ── Adım navigasyonu ────────────────────────────────────────────────────

      setStep: (step) =>
        set(
          (state) => ({
            direction: step >= state.step ? 1 : -1,
            step: Math.min(Math.max(step, 1), TOTAL_STEPS),
          }),
          false,
          "setStep"
        ),

      nextStep: () =>
        set(
          (state) => ({
            direction: 1,
            step: Math.min(state.step + 1, TOTAL_STEPS),
          }),
          false,
          "nextStep"
        ),

      prevStep: () =>
        set(
          (state) => ({
            direction: -1,
            step: Math.max(state.step - 1, 1),
          }),
          false,
          "prevStep"
        ),

      // ── Gömlek tercihleri ────────────────────────────────────────────────────

      setFabric:      (fabric)      => set({ fabric },      false, "setFabric"),
      setCollar:      (collar)      => set({ collar },      false, "setCollar"),
      setCuffs:       (cuffs)       => set({ cuffs },       false, "setCuffs"),
      setPocket:      (pocket)      => set({ pocket },      false, "setPocket"),
      setPlacket:     (placket)     => set({ placket },     false, "setPlacket"),
      setBottomCut:   (bottomCut)   => set({ bottomCut },   false, "setBottomCut"),
      setButtonColor: (buttonColor) => set({ buttonColor }, false, "setButtonColor"),

      setMonogram: (monogram) =>
        set(
          { monogram: monogram.slice(0, 3).toUpperCase() },
          false,
          "setMonogram"
        ),

      setMonogramPosition: (x, y) =>
        set(
          {
            monogramX: Math.max(5, Math.min(90, x)),
            monogramY: Math.max(5, Math.min(90, y)),
          },
          false,
          "setMonogramPosition"
        ),

      setMonogramSize: (size) =>
        set(
          { monogramSize: Math.max(1, Math.min(5, size)) },
          false,
          "setMonogramSize"
        ),

      // ── Vücut profili + otomatik ölçü hesaplama ─────────────────────────────

      setBodyProfile: (patch) =>
        set(
          (state) => {
            const updatedProfile: BodyProfile = {
              ...state.bodyProfile,
              ...patch,
            };
            return {
              bodyProfile:  updatedProfile,
              measurements: calculateMeasurements(updatedProfile),
            };
          },
          false,
          "setBodyProfile"
        ),

      // ── Sıfırlama ────────────────────────────────────────────────────────────

      reset: () => set(initialState, false, "reset"),
    }),
    { name: "ShirtStore" }
  )
);
