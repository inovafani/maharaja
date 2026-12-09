"use client";

import { useState } from "react";
import { animate, AnimatePresence, motion } from "motion/react";
import { Cta } from "./Cta";

const LOGO = "https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/69450ef0b411be1667e23f93_e37f652c415cc82f5ccbe8f809e3430c3b8a5801";

const links = [
  ["About", "#"],
  ["The Island", "#the-island"],
  ["Investment", "#investment"],
  ["FAQs", "#FAQ"],
];

const ease = [0.16, 1, 0.3, 1] as const;

// Document position from layout (offsetTop), so the Reveal slide-in transform doesn't skew it.
function docTop(el: HTMLElement) {
  let y = 0;
  for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) y += n.offsetTop;
  return y;
}

/** Smooth-scroll to an in-page anchor with motion, stopping just below the sticky header. */
function scrollToHash(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  const target = href === "#" ? null : document.querySelector<HTMLElement>(href);
  if (href !== "#" && !target) return;
  e.preventDefault();
  history.pushState(null, "", href === "#" ? location.pathname : href);

  // Re-measured every frame: lazy images above the target load mid-scroll and push it down.
  const dest = () => {
    const header = document.querySelector<HTMLElement>(".sticky-header")?.offsetHeight ?? 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return Math.min(max, target ? docTop(target) - header - 12 : 0);
  };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return window.scrollTo(0, dest());

  const from = window.scrollY;
  const anim = animate(0, 1, {
    duration: 1,
    ease: [0.65, 0, 0.35, 1],
    onUpdate: (p) => window.scrollTo(0, from + (dest() - from) * p),
  });
  // Let the user take over: any wheel or touch cancels the glide.
  const stop = () => anim.stop();
  window.addEventListener("wheel", stop, { once: true, passive: true });
  window.addEventListener("touchstart", stop, { once: true, passive: true });
}

function Links({ onPick }: { onPick?: () => void }) {
  return links.map(([label, href]) => (
    <div key={label} className="menu-item _01">
      <a
        href={href}
        onClick={(e) => {
          onPick?.();
          scrollToHash(e, href);
        }}
        className="nav-link-3 w-nav-link"
      >
        {label}
      </a>
    </div>
  ));
}

// Burger lines: top/bottom fold into an X, middle fades.
const lines = [
  { d: "M5 9h20", open: { y: 6, rotate: 45 } },
  { d: "M5 15h20", open: { opacity: 0 } },
  { d: "M5 21h20", open: { y: -6, rotate: -45 } },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((o) => !o);
  return (
    <section className="section-35">
      <div className="w-layout-blockcontainer container-44 w-container">
        <div data-collapse="medium" data-animation="default" role="banner" className="navbar w-nav">
          <div className="nav-menu-wrapper-3 maharaja">
            <a href="#" className="project-logo w-nav-brand">
              <img
                sizes="(max-width: 991px) 32px, (max-width: 1279px) 3vw, (max-width: 1439px) 32px, (max-width: 1919px) 2vw, 32px"
                height={32}
                alt="Logo"
                src={`${LOGO}.png`}
                srcSet={`${LOGO}-p-500.png 500w, ${LOGO}.png 750w`}
                className="logo-header maharaja"
              />
            </a>
            <nav role="navigation" className="nav-menu w-nav-menu"><Links /></nav>
            <div className="header-button-wrapper">
              <div
                role="button"
                tabIndex={0}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                onClick={toggle}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle())}
                className={`humburger-bg w-nav-button${open ? " w--open" : ""}`}
              >
                <svg viewBox="0 0 30 30" className="humburger-icon burger" aria-hidden>
                  {lines.map((l) => (
                    <motion.path
                      key={l.d}
                      d={l.d}
                      style={{ transformOrigin: "15px 15px", transformBox: "view-box" }}
                      animate={open ? l.open : { y: 0, rotate: 0, opacity: 1 }}
                      transition={{ duration: 0.35, ease }}
                    />
                  ))}
                </svg>
              </div>
              <div className="button-header">
                <Cta size="sm">Invest Now</Cta>
              </div>
            </div>
          </div>
          <AnimatePresence>
            {open && (
              <div key="menu" className="w-nav-overlay nav-overlay-open">
                <motion.nav
                  role="navigation"
                  className="nav-menu w-nav-menu"
                  data-nav-menu-open=""
                  // Webflow's JS sized the overlay to the menu; relative positioning does the same.
                  style={{ position: "relative" }}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease }}
                >
                  <Links onPick={() => setOpen(false)} />
                </motion.nav>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
