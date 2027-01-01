
"use client";

import { useState } from "react";
import { ArrowUp } from "lucide-react";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();

  useMotionValueEvent(
    scrollY,
    "change",
    (latest) => {
      setVisible(latest > 700);
    }
  );

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion
        ? "instant"
        : "smooth",
    });
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Scroll back to top"
          title="Back to top"
          onClick={scrollToTop}
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 12,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 12,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.2,
          }}
          className="fixed bottom-5 right-5 z-40 flex size-11 items-center justify-center rounded-xl border border-border bg-surface text-primary shadow-lg transition-colors hover:bg-accent sm:bottom-8 sm:right-8"
        >
          <ArrowUp
            className="size-5"
            aria-hidden="true"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
