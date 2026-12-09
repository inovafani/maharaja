"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Tab = { label: string; photos: [string, string][] };

/** Webflow tabs: photos are CSS backgrounds from webflow.css, picked by class name. */
export function LodgeTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="w-tabs">
      <div className="tabs-menu w-tab-menu" role="tablist">
        {tabs.map((t, i) => (
          <a
            key={t.label}
            role="tab"
            tabIndex={0}
            aria-selected={i === active}
            onClick={() => setActive(i)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setActive(i))}
            className={`tab-link-tab-${i + 1} w-inline-block w-tab-link${i === active ? " w--current" : ""}`}
          >
            <div>{t.label}</div>
          </a>
        ))}
      </div>
      <div className="w-tab-content">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            role="tabpanel"
            className="w-tab-pane w--tab-active"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="div-block-361">
              {tabs[active].photos.map(([cls, caption], i) => (
                <motion.div
                  key={caption}
                  className={`div-block-362 ${cls}`.trim()}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                >
                  <div className="text-block-141">{caption}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
