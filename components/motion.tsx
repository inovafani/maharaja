"use client";

import { motion, MotionConfig, type HTMLMotionProps } from "motion/react";

const ease = [0.16, 1, 0.3, 1] as const;

/** Respect the OS "reduce motion" setting for every animation on the page. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Section content rises in once as it scrolls into view. Renders the same div, so Webflow classes keep working. */
export function Reveal(props: HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.8, ease }}
      {...props}
    />
  );
}

/** Hero columns animate in on page load. */
export function Rise({ delay = 0, ...props }: HTMLMotionProps<"div"> & { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease, delay }}
      {...props}
    />
  );
}
