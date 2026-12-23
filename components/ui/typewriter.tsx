"use client";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface TypewriterProps {
  text: string | string[];
  speed?: number;
  initialDelay?: number;
  waitTime?: number;
  deleteSpeed?: number;
  loop?: boolean;
  className?: string;
  showCursor?: boolean;
  hideCursorOnType?: boolean;
  cursorChar?: string | ReactNode;
  cursorAnimationVariants?: { initial: Variants["initial"]; animate: Variants["animate"] };
  cursorClassName?: string;
}

export function Typewriter({
  text,
  speed = 50,
  initialDelay = 0,
  waitTime = 2000,
  deleteSpeed = 30,
  loop = true,
  className,
  showCursor = true,
  hideCursorOnType = false,
  cursorChar = "|",
  cursorClassName = "ml-1",
  cursorAnimationVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.01, repeat: Infinity, repeatDelay: 0.4, repeatType: "reverse" } },
  },
}: TypewriterProps) {
  const texts = useMemo(() => Array.isArray(text) ? text : [text], [text]);
  const reducedMotion = usePrefersReducedMotion();
  // Render a complete role on the server, even if scripts never load.
  const [state, setState] = useState({ index: 0, length: texts[0]?.length ?? 0, deleting: false, first: true });
  const currentText = texts[state.index] ?? "";

  useEffect(() => {
    if (reducedMotion || texts.length === 0) return;
    const complete = state.length >= currentText.length;
    if (!state.deleting && complete && (!loop && state.index === texts.length - 1 || texts.length === 1)) return;
    const delay = state.deleting ? deleteSpeed : complete ? waitTime + (state.first ? initialDelay : 0) : speed;
    const timer = setTimeout(() => {
      setState(previous => {
        if (previous.deleting) {
          return previous.length > 0
            ? { ...previous, length: previous.length - 1 }
            : { index: (previous.index + 1) % texts.length, length: 0, deleting: false, first: false };
        }
        return complete ? { ...previous, deleting: true, first: false } : { ...previous, length: previous.length + 1 };
      });
    }, delay);
    return () => clearTimeout(timer);
  }, [state, currentText, texts, reducedMotion, deleteSpeed, speed, waitTime, initialDelay, loop]);

  return (
    <span className={cn("inline whitespace-pre-wrap tracking-tight", className)}>
      <span className="sr-only">{texts.join(", ")}</span>
      <span aria-hidden="true">{reducedMotion ? texts[0] : currentText.slice(0, state.length)}</span>
      {showCursor && !reducedMotion && (
        <motion.span
          aria-hidden="true"
          variants={cursorAnimationVariants}
          className={cn("typewriter-cursor", cursorClassName, hideCursorOnType && (state.length < currentText.length || state.deleting) && "hidden")}
          initial="initial"
          animate="animate"
        >
          {cursorChar}
        </motion.span>
      )}
    </span>
  );
}
