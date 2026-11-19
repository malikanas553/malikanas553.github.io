import { useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';

/** Scroll progress shown as flashing firmware: a thin bar on top and a readout once you leave the hero. */
export function FlashProgress() {
  const { scrollY, scrollYProgress } = useScroll();
  const [p, setP] = useState(0);
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollYProgress, 'change', setP);
  useMotionValueEvent(scrollY, 'change', (y) => setShow(y > window.innerHeight * 0.8));
  const done = p > 0.985;
  return (
    <>
      <div className="pointer-events-none fixed left-0 top-0 z-[60] h-[2px] bg-signal shadow-[0_0_8px_rgba(77,163,255,0.8)]" style={{ width: `${p * 100}%` }} aria-hidden />
      <div
        className={`pointer-events-none fixed bottom-3 right-3 z-[60] rounded border bg-board/90 px-2.5 py-1 font-mono text-[10px] backdrop-blur transition-opacity duration-300 sm:bottom-4 sm:right-4 sm:text-[11px] ${
          show ? 'opacity-100' : 'opacity-0'
        } ${done ? 'border-ok/60 text-ok' : 'border-board-line text-silk-mute'}`}
        aria-hidden
      >
        {done ? 'verify OK ✓' : <>flashing malik.bin ▸ <span className="text-signal">{Math.round(p * 100)}%</span></>}
      </div>
    </>
  );
}
