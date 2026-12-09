"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Qa = { q: string; a: string };

const PLUS = "https://cdn.prod.website-files.com/619f5eb73edb835d991b0881/61a790bab05b982126cc227a_icons8-plus-240.png";
const ease = [0.16, 1, 0.3, 1] as const;

/** One open at a time, a click outside closes it. Two equal columns; an odd last card is centred. */
export function Faq({ items }: { items: Qa[] }) {
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!(e.target as Element).closest(".w-dropdown")) setOpen(null);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  return (
    <div className="faq-grid">
      {items.map((qa) => {
        const isOpen = open === qa.q;
        const toggle = () => setOpen(isOpen ? null : qa.q);
        return (
          <div key={qa.q} className="toggle-main second third w-dropdown">
            <div
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              onClick={toggle}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle())}
              className={`drodpwdown-toggle-main w-dropdown-toggle${isOpen ? " w--open" : ""}`}
            >
              <div className="qa-text-main font faq second">{qa.q}</div>
              <motion.div
                className="toggle-icon maharajafaq"
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.4, ease }}
              >
                <img width={14} src={PLUS} alt="" className="filter-image" />
              </motion.div>
            </div>
            <AnimatePresence initial={false}>
              {isOpen && (
                // Height only: fading content inside a backdrop-filter card makes Chrome flash.
                <motion.div
                  key="a"
                  className="faq-answer"
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  transition={{ duration: 0.45, ease }}
                >
                  <nav className="toggle-content w-dropdown-list w--open">
                    <p className="paragraph-13 pang second">{qa.a}</p>
                  </nav>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
