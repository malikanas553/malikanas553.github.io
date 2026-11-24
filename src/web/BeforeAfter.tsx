import { useRef, useState, type PointerEvent as RPointerEvent, type KeyboardEvent } from 'react';
import { Kicker, h2, wrap } from './kit';

/** A dated, cluttered homepage for a fictional business. */
function Dated() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#fffbe6] p-[3%] font-serif text-[#222]" style={{ fontFamily: 'Times New Roman, serif' }}>
      <div className="flex items-center justify-between border-b-4 border-double border-[#c0392b] bg-[#2b4c9b] px-[2%] py-[1.5%] text-white">
        <b className="text-[clamp(12px,2.2vw,22px)] italic text-[#ffd700]">~*~ Corner Bakery ~*~</b>
        <span className="text-[clamp(7px,0.9vw,11px)] underline">HOME | ABOUT US | PRODUCTS | GALLERY | NEWS | GUESTBOOK | CONTACT</span>
      </div>
      <div className="mt-[2%] bg-[#ff0] px-[1%] text-center text-[clamp(8px,1vw,12px)] font-bold text-[#c00]">!!! WELCOME TO OUR WEBSITE !!! BEST BREAD IN TOWN !!! CLICK HERE !!!</div>
      <div className="mt-[3%] grid grid-cols-[1fr_1.6fr] gap-[3%]">
        <div className="border-2 border-[#888] bg-[#ddd] p-[4%] text-[clamp(7px,0.85vw,11px)] leading-tight">
          <b>Menu:</b>
          <br />» Bread » Cakes » Pastries » Cookies » Drinks » Specials » Other
          <br />
          <br />
          <b>Opening hours:</b> please call us
        </div>
        <div className="text-[clamp(7px,0.9vw,12px)] leading-snug">
          <p className="text-[clamp(10px,1.6vw,18px)] font-bold text-[#2b4c9b]">About Our Bakery</p>
          <p className="mt-1">Welcome to the Corner Bakery website. We are a bakery. We bake bread and other things every day. Our bakery has been baking for a long time and we hope you enjoy our products which are baked with care. Please visit us or call for more information about all of our many products and services.</p>
          <p className="mt-1 text-[#0000ee] underline">Click here to read more...</p>
          <span className="mt-[3%] inline-block border border-[#666] bg-[#eee] px-1 text-[clamp(6px,0.7vw,9px)]">submit</span>
        </div>
      </div>
      <div className="mt-[3%] text-center text-[clamp(6px,0.7vw,9px)] text-[#666]">Best viewed in 800x600 · You are visitor #000417</div>
    </div>
  );
}

/** The same bakery, refreshed. */
function Fresh() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#fbf5ec] text-[#3a2617]">
      <div className="flex items-center justify-between px-[5%] pt-[4%]">
        <b className="text-[clamp(12px,2vw,22px)]" style={{ fontFamily: 'Fraunces, Georgia, serif' }}>Corner Bakery</b>
        <span className="hidden gap-5 text-[clamp(8px,1.1vw,13px)] opacity-70 sm:flex"><span>Menu</span><span>Visit</span><span>Order</span></span>
      </div>
      <div className="grid grid-cols-[1.2fr_1fr] items-center gap-[5%] px-[5%] pt-[6%]">
        <div>
          <p className="text-[clamp(16px,3.4vw,42px)] font-semibold leading-[1.05]" style={{ fontFamily: 'Fraunces, Georgia, serif' }}>Bread worth getting up for.</p>
          <p className="mt-[4%] text-[clamp(8px,1.15vw,14px)] opacity-70">Baked every morning, two streets from the square.</p>
          <span className="mt-[6%] inline-block rounded-full bg-[#b85c2c] px-[6%] py-[3%] text-[clamp(8px,1.1vw,14px)] font-semibold text-white">Order for pickup</span>
        </div>
        <div className="aspect-[4/5] rounded-xl bg-gradient-to-br from-[#d9a06e] to-[#7a4a2a]" />
      </div>
    </div>
  );
}

/** Drag (or use the arrow keys) to compare a dated site with a refreshed one. */
export function BeforeAfter() {
  const box = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(50);
  const drag = useRef(false);
  const fromPointer = (e: RPointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    setV(Math.round(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100))));
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') setV((x) => Math.max(0, x - 5));
    else if (e.key === 'ArrowRight') setV((x) => Math.min(100, x + 5));
    else return;
    e.preventDefault();
  };

  return (
    <section id="before-after" className="scroll-mt-16 py-24">
      <div className={wrap}>
        <div className="mx-auto max-w-2xl text-center">
          <Kicker>Before → after</Kicker>
          <h2 className={h2}>Already have a website?</h2>
          <p className="mt-4 text-lg text-[#6b6b6b]">Drag to see what a refresh can do.</p>
        </div>
        <div
          ref={box}
          className="relative mx-auto mt-10 aspect-[16/10] w-full max-w-[900px] touch-pan-y select-none overflow-hidden rounded-2xl border border-[#e4e1da] shadow-[0_30px_80px_rgba(20,20,20,0.12)]"
          onPointerDown={(e) => {
            drag.current = true;
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
            fromPointer(e);
          }}
          onPointerMove={(e) => drag.current && fromPointer(e)}
          onPointerUp={() => (drag.current = false)}
          onPointerCancel={() => (drag.current = false)}
        >
          <Fresh />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}>
            <Dated />
          </div>
          <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-xs font-semibold text-white">Before</span>
          <span className="absolute right-3 top-3 rounded-full bg-[#2457ff] px-2.5 py-1 text-xs font-semibold text-white">After</span>
          <div className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.15)]" style={{ left: `${v}%` }} aria-hidden />
          <div
            role="slider"
            tabIndex={0}
            aria-label="Drag to compare before and after"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={v}
            onKeyDown={onKey}
            className="absolute top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full bg-white text-[#121212] shadow-[0_6px_20px_rgba(0,0,0,0.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457ff]"
            style={{ left: `${v}%` }}
          >
            <span aria-hidden className="text-sm font-bold">‹ ›</span>
          </div>
        </div>
      </div>
    </section>
  );
}
