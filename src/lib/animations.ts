import type { Variants } from "framer-motion";

/**
 * Yön farkında yatay geçiş animasyonu.
 * custom prop olarak direction: 1 (ileri) | -1 (geri) alır.
 */
export const slideVariants: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction * 20,
  }),
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction * -20,
    transition: { duration: 0.25, ease: "easeIn" },
  }),
};
