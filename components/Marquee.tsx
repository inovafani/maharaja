"use client";

import { useEffect, useRef } from "react";
import { useAnimate, useReducedMotion, type AnimationPlaybackControls } from "motion/react";

// Each class picks a photo from webflow.css; the set repeats 3x so the -50% loop is seamless.
const top = ["", "kedua", "ketiga", "keempat", "kelima", "keenam"];
const bottom = ["bottom", "kedua bottom2", "ketiga bottom3", "keempat bottom4", "kelima bottom5", "keenam bottom6"];
const x3 = (a: string[]) => [...a, ...a, ...a];

export function Marquee() {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const controls = useRef<AnimationPlaybackControls[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const opts = { duration: 40, ease: "linear", repeat: Infinity } as const;
    controls.current = [
      animate(".marquee-track:not(.marquee-bottom)", { x: ["-50%", "0%"] }, opts),
      animate(".marquee-bottom", { x: ["0%", "-50%"] }, opts),
    ];
    return () => controls.current.forEach((c) => c.stop());
  }, [animate, reduce]);

  return (
    <div
      ref={scope}
      className="marquee-wrapper"
      onMouseEnter={() => controls.current.forEach((c) => c.pause())}
      onMouseLeave={() => controls.current.forEach((c) => c.play())}
    >
      <div className="marquee-track">
        {x3(top).map((c, i) => <div key={i} className={`image-item ${c}`.trim()} />)}
      </div>
      <div className="marquee-track marquee-bottom">
        {x3(bottom).map((c, i) => <div key={i} className={`image-item ${c}`} />)}
      </div>
    </div>
  );
}
