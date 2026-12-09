"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";

export const BOOKING_URL = "https://api.leadconnectorhq.com/widget/bookings/maharaja";

const sizes = {
  sm: "tw:h-10 tw:px-5 tw:text-sm",
  md: "tw:h-12 tw:px-7 tw:text-[15px]",
};

type Fill = { x: number; y: number; d: number; on: boolean };

/**
 * Rounded button: dark teal at rest; on hover a cyan circle spreads out from the cursor
 * and shrinks back toward where the cursor leaves.
 */
export function Cta({
  children,
  href = BOOKING_URL,
  size = "md",
  className = "",
}: {
  children: React.ReactNode;
  href?: string;
  size?: keyof typeof sizes;
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [fill, setFill] = useState<Fill>({ x: 0, y: 0, d: 0, on: false });

  // Origin of the circle; diameter covers the whole button from any point.
  const at = (on: boolean, e?: { clientX: number; clientY: number }) => {
    const r = ref.current!.getBoundingClientRect();
    setFill({
      x: e ? e.clientX - r.left : r.width / 2,
      y: e ? e.clientY - r.top : r.height / 2,
      d: 2 * Math.hypot(r.width, r.height),
      on,
    });
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseEnter={(e) => at(true, e)}
      onMouseLeave={(e) => at(false, e)}
      onFocus={(e) => e.currentTarget.matches(":focus-visible") && at(true)}
      onBlur={() => at(false)}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 600, damping: 30 }}
      className={`tw:relative tw:isolate tw:inline-flex tw:items-center tw:justify-center tw:overflow-hidden tw:whitespace-nowrap tw:rounded-xl tw:bg-[#01313e] tw:font-semibold tw:no-underline tw:outline-offset-2 tw:focus-visible:outline-2 tw:focus-visible:outline-[#01313e] ${sizes[size]} ${className}`}
    >
      <motion.span
        aria-hidden
        className="tw:pointer-events-none tw:absolute tw:-z-10 tw:rounded-full tw:bg-[#27c4f3]"
        style={{ left: fill.x, top: fill.y, width: fill.d, height: fill.d, x: "-50%", y: "-50%" }}
        initial={false}
        animate={{ scale: fill.on ? 1 : 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      />
      <span className={`tw:transition-colors tw:duration-300 ${fill.on ? "tw:text-[#01313e]" : "tw:text-[#fff]"}`}>
        {children}
      </span>
    </motion.a>
  );
}
