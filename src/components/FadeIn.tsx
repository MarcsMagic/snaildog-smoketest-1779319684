/**
 * Tiny React island that fades + lifts its children into view on scroll.
 *
 * Used selectively from Astro components via:
 *   <FadeIn client:visible delay={0.1}>...</FadeIn>
 *
 * Honors the user's `prefers-reduced-motion` preference automatically
 * (Framer Motion does this internally).
 */
import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
};

export default function FadeIn({
  children,
  delay = 0,
  y = 24,
  duration = 0.6,
  className,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
