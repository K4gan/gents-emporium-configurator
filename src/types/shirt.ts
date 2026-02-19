// ─── Kumaş / Yaka / Manşet seçenekleri ──────────────────────────────────────

export type FabricOption =
  | "linen"
  | "poplin"
  | "sateen"
  | "sateen-poplin"
  | "velvet"
  | "twinn-gabardin"
  | "jersey"
  | null;

export type CollarOption =
  | "kent"
  | "cutaway"
  | "button-down"
  | "mandarin"
  | "spread"
  | null;

export type CuffOption =
  | "single"
  | "double"
  | "french"
  | "convertible"
  | null;

// ─── İnce Detay seçenekleri ──────────────────────────────────────────────────

export type PocketOption     = "Cepsiz" | "Tek Cep" | null;
export type PlacketOption    = "Fransız Pat" | "Gizli Pat" | "Klasik" | null;
export type BottomCutOption  = "Pantolon İçi" | "Serbest" | null;
export type ButtonColorOption = "Sedef Beyaz" | "Koyu Korno" | null;

// ─── Vücut profili ────────────────────────────────────────────────────────────

export type ChestShape    = "Zayıf" | "Normal" | "Atletik" | "Geniş";
export type BellyShape    = "Düz" | "Hafif Göbekli" | "Göbekli";
export type FitPreference = "Slim Fit" | "Regular Fit" | "Comfort Fit";

export interface BodyProfile {
  height:     number;
  weight:     number;
  chestShape: ChestShape;
  bellyShape: BellyShape;
  fit:        FitPreference;
}

// ─── Hesaplanmış ölçüler ─────────────────────────────────────────────────────

export interface Measurements {
  neck:   number;
  chest:  number;
  waist:  number;
  sleeve: number;
  length: number;
}

// ─── Store tipi ───────────────────────────────────────────────────────────────

export interface ShirtState {
  step:        number;
  direction:   1 | -1;
  fabric:      FabricOption;
  collar:      CollarOption;
  cuffs:       CuffOption;
  pocket:      PocketOption;
  placket:     PlacketOption;
  bottomCut:   BottomCutOption;
  buttonColor: ButtonColorOption;
  monogram:     string;
  monogramX:    number;   // % 0-100, default 35
  monogramY:    number;   // % 0-100, default 42
  monogramSize: number;   // 1-5, default 2
  bodyProfile:  BodyProfile;
  measurements: Measurements | null;
}

export interface ShirtActions {
  setStep:        (step: number) => void;
  nextStep:       () => void;
  prevStep:       () => void;
  setFabric:      (fabric: FabricOption) => void;
  setCollar:      (collar: CollarOption) => void;
  setCuffs:       (cuffs: CuffOption) => void;
  setPocket:      (pocket: PocketOption) => void;
  setPlacket:     (placket: PlacketOption) => void;
  setBottomCut:   (bottomCut: BottomCutOption) => void;
  setButtonColor: (buttonColor: ButtonColorOption) => void;
  setMonogram:         (monogram: string) => void;
  setMonogramPosition: (x: number, y: number) => void;
  setMonogramSize:     (size: number) => void;
  setBodyProfile:      (patch: Partial<BodyProfile>) => void;
  reset:               () => void;
}

export type ShirtStore = ShirtState & ShirtActions;
