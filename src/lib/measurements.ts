import type {
  BodyProfile,
  Measurements,
  ChestShape,
  BellyShape,
  FitPreference,
} from "@/types/shirt";

// ─────────────────────────────────────────────────────────────────────────────
// Referans beden: 175 cm / 75 kg / Normal / Düz / Slim Fit
// ─────────────────────────────────────────────────────────────────────────────
const REF = {
  height: 175,
  weight: 75,
  neck:   39,
  chest:  100,
  waist:  88,
  sleeve: 64,
  length: 74,
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// Vücut şekli düzeltmeleri (göğüs ölçüsüne eklenir)
// ─────────────────────────────────────────────────────────────────────────────
const CHEST_SHAPE_MODIFIER: Record<ChestShape, number> = {
  Zayıf:   -4,
  Normal:   0,
  Atletik: +5,
  Geniş:   +8,
};

// ─────────────────────────────────────────────────────────────────────────────
// Karın şekli düzeltmeleri (bel ölçüsüne eklenir)
// ─────────────────────────────────────────────────────────────────────────────
const BELLY_SHAPE_MODIFIER: Record<BellyShape, number> = {
  "Düz":            0,
  "Hafif Göbekli": +6,
  "Göbekli":       +12,
};

// ─────────────────────────────────────────────────────────────────────────────
// Kalıp tercihi düzeltmeleri (göğüs ve bele eklenir)
// ─────────────────────────────────────────────────────────────────────────────
const FIT_MODIFIER: Record<FitPreference, number> = {
  "Slim Fit":    -3,
  "Regular Fit":  0,
  "Comfort Fit": +4,
};

// ─────────────────────────────────────────────────────────────────────────────
// Ana hesaplama fonksiyonu — saf, bağımsız, test edilebilir
// ─────────────────────────────────────────────────────────────────────────────
export function calculateMeasurements(profile: BodyProfile): Measurements {
  const { height, weight, chestShape, bellyShape, fit } = profile;

  const dH = height - REF.height;   // boy farkı
  const dW = weight - REF.weight;   // kilo farkı

  const chestMod = CHEST_SHAPE_MODIFIER[chestShape];
  const bellyMod = BELLY_SHAPE_MODIFIER[bellyShape];
  const fitMod   = FIT_MODIFIER[fit];

  return {
    neck:   Math.round(REF.neck   + dW * 0.2),
    chest:  Math.round(REF.chest  + dW * 0.8  + dH * 0.2 + chestMod + fitMod),
    waist:  Math.round(REF.waist  + dW * 1.0  + dH * 0.1 + bellyMod + fitMod),
    sleeve: Math.round(REF.sleeve + dH * 0.4),
    length: Math.round(REF.length + dH * 0.5),
  };
}
