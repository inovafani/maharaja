"use client";

import { useEffect, useState } from "react";

const units = [
  ["days-box", "D"],
  ["hours-box", "H"],
  ["minutes-box", "M"],
  ["second-box", "S"],
] as const;

function partsUntil(target: number) {
  const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
  return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
}

export function Countdown({ deadline }: { deadline: string }) {
  // Starts at zeros like the Webflow markup so server and client render the same; the clock fills in after mount.
  const [parts, setParts] = useState([0, 0, 0, 0]);

  useEffect(() => {
    const target = new Date(deadline).getTime();
    const tick = () => setParts(partsUntil(target));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [deadline]);

  return (
    <section className="section-36">
      <div className="div-block-586 black maharaja">
        <div className="text-body small text-white font countdown maharaja">Deadline</div>
        <div className="counting-box color" role="timer">
          {units.map(([box, unit], i) => (
            <div key={unit} className={box}>
              <div className="text-body small text-white font black maharaja">
                {String(parts[i]).padStart(2, "0")}
              </div>
              <div className="text-counting-3 font maharaja">{unit}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
