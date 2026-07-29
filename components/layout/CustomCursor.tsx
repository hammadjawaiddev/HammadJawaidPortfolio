"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springConfig = { damping: 28, stiffness: 320, mass: 0.5 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const dotSpring = { damping: 40, stiffness: 900, mass: 0.2 };
  const dx = useSpring(dotX, dotSpring);
  const dy = useSpring(dotY, dotSpring);

  useEffect(() => {
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    setIsTouch(isTouchDevice);
    if (isTouchDevice) return;

    function handleMove(e: MouseEvent) {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
      dotX.set(e.clientX - 3);
      dotY.set(e.clientY - 3);
      setIsVisible(true);

      const target = e.target as HTMLElement;
      const interactive = target.closest(
        "a, button, [data-cursor='pointer']"
      );
      setIsPointer(!!interactive);
    }

    function handleLeave() {
      setIsVisible(false);
    }

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [cursorX, cursorY, dotX, dotY]);

  if (isTouch) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[70] hidden md:block">
      <motion.div
        style={{ x, y, opacity: isVisible ? 1 : 0 }}
        animate={{ scale: isPointer ? 1.8 : 1 }}
        transition={{ scale: { duration: 0.25, ease: "easeOut" } }}
        className="absolute h-8 w-8 rounded-full border border-white/40 mix-blend-difference"
      />
      <motion.div
        style={{ x: dx, y: dy, opacity: isVisible ? 1 : 0 }}
        className="absolute h-1.5 w-1.5 rounded-full bg-white mix-blend-difference"
      />
    </div>
  );
}
