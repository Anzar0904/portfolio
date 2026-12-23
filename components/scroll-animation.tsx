"use client";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

interface ScrollAnimationProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "fade";
  distance?: number;
}

export function ScrollAnimation({
  children,
  className = "",
  delay = 0,
  duration = 0.6,
  direction = "up",
  distance = 40,
}: ScrollAnimationProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20px" });
  const reducedMotion = usePrefersReducedMotion();
  const enter = isInView && !reducedMotion;
  const x = direction === "left" ? distance : direction === "right" ? -distance : 0;
  const y = direction === "up" ? distance : direction === "down" ? -distance : 0;

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={enter ? { x: [x, 0], y: [y, 0], opacity: [0.6, 1] } : { x: 0, y: 0, opacity: 1 }}
      transition={{ duration: reducedMotion ? 0 : duration, delay: enter ? delay : 0, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type AnimationProps = { children: ReactNode; className?: string; delay?: number };

export function FadeInText(props: AnimationProps) {
  return <ScrollAnimation {...props} direction="fade" />;
}

export function SlideUp(props: AnimationProps) {
  return <ScrollAnimation {...props} direction="up" />;
}

export function SlideInLeft(props: AnimationProps) {
  return <ScrollAnimation {...props} direction="left" distance={30} />;
}

export function SlideInRight(props: AnimationProps) {
  return <ScrollAnimation {...props} direction="right" distance={30} />;
}

export function StaggeredAnimation({
  children,
  className = "",
  delay = 0,
  direction = "up",
  distance = 20,
}: Omit<ScrollAnimationProps, "duration">) {
  return (
    <div className={className}>
      {(Array.isArray(children) ? children : [children]).map((child, index) => (
        <ScrollAnimation key={index} direction={direction} distance={distance} delay={delay + index * 0.08}>
          {child}
        </ScrollAnimation>
      ))}
    </div>
  );
}
