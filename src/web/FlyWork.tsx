import { useEffect, useRef, useState } from 'react';
import { useInView, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { assetsBroken, freshUrl, pageLooksReal, revealInside } from '../lib/liveFrame';
import { flyTransform, type FlyState } from './logic';
import { Kicker, wrap } from './kit';

const ETECH = {
  k: '01 · Online learning',
  t: 'eTech',
  d: 'A landing page for an online learning platform: courses, teachers and a clear way to sign up.',
  url: 'https://malikanas553.github.io/etech/',
  img: '/media/etech.png',
};
const URIT = {
  k: '02 · Business landing page',
  t: 'URIT',
  d: 'A bold landing page with a sign-up form, made to look sharp on a phone first.',
  url: 'https://malikanas553.github.io/urit/',
  img: '/media/urit.png',
};

const linkCls =
  'mt-4 inline-flex min-h-[44px] items-center rounded-xl border border-[#3a3a3d] px-4 font-semibold text-white transition hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2457ff]';

function Caption({ p, show }: { p: typeof ETECH; show: boolean }) {
  return (
    <div
      className="absolute bottom-[8vh] left-5 right-5 z-10 max-w-[380px] rounded-2xl bg-[rgba(15,15,16,0.88)] p-5 backdrop-blur sm:left-[6vw] sm:right-auto sm:p-6"
      style={{ opacity: show ? 1 : 0, transition: 'opacity .4s', pointerEvents: show ? 'auto' : 'none' }}
      aria-hidden={!show}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8b8b8b]">{p.k}</p>
      <h3 className="mt-2 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">{p.t}</h3>
      <p className="mt-2 leading-relaxed text-[#b9b9b9]">{p.d}</p>
      <a href={p.url} target="_blank" rel="noreferrer" className={linkCls} tabIndex={show ? 0 : -1}>
        Open the live site ↗
      </a>
    </div>
  );
}

/** URIT live at phone width (390px), scaled to the phone screen; screenshot underneath until it loads. */
function LivePhoneSite({ mount }: { mount: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [stamp, setStamp] = useState(() => Date.now());
  const retries = useRef(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setK(el.clientWidth / 390));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className="relative h-full w-full overflow-hidden rounded-[28px] bg-white">
      <img src={URIT.img} alt="URIT website" className={`absolute inset-0 h-full w-full object-cover object-left-top transition-opacity duration-500 ${loaded ? 'opacity-0' : 'opacity-100'}`} />
      {mount && k > 0 && (
        <iframe
          key={stamp}
          src={freshUrl(URIT.url, stamp)}
          title="URIT, live"
          className={`absolute left-0 top-0 origin-top-left border-0 transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          style={{ width: 390, height: `${100 / k}%`, transform: `scale(${k})` }}
          onLoad={(e) => {
            const f = e.currentTarget;
            const broken = assetsBroken(f) || !pageLooksReal(f);
            if (broken && retries.current < 2) {
              retries.current += 1;
              setStamp(Date.now());
              return;
            }
            // still an error page after the retries: keep showing the screenshot
            if (!pageLooksReal(f)) return;
            revealInside(f);
            setLoaded(true);
          }}
        />
      )}
    </div>
  );
}

function StaticCards() {
  return (
    <div className={`${wrap} grid gap-6 pb-24 md:grid-cols-2`}>
      {[ETECH, URIT].map((p) => (
        <div key={p.t} className="overflow-hidden rounded-2xl border border-[#2a2a2c] bg-[#161617]">
          <img src={p.img} alt={`${p.t} website`} className="aspect-[16/10] w-full object-cover object-top" />
          <div className="p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8b8b8b]">{p.k}</p>
            <h3 className="mt-2 text-3xl font-extrabold tracking-[-0.03em]">{p.t}</h3>
            <p className="mt-2 text-[#b9b9b9]">{p.d}</p>
            <a href={p.url} target="_blank" rel="noreferrer" className={linkCls}>Open the live site ↗</a>
          </div>
        </div>
      ))}
    </div>
  );
}

/** "Step inside the work": the camera zooms into eTech on a laptop, then a phone swings in with URIT live. */
export function FlyWork() {
  const ref = useRef<HTMLDivElement>(null);
  const lap = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const near = useInView(ref, { once: true, margin: '600px 0px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [p, setP] = useState(0);
  const [size, setSize] = useState({ vw: 1280, vh: 800, lw: 620 });
  useMotionValueEvent(scrollYProgress, 'change', setP);
  useEffect(() => {
    const on = () => setSize({ vw: innerWidth, vh: innerHeight, lw: lap.current?.offsetWidth ?? 620 });
    on();
    addEventListener('resize', on);
    return () => removeEventListener('resize', on);
  }, []);

  const t: FlyState = flyTransform(p, size.vw, size.vh, size.lw);
  const dot = Math.min(3, Math.floor(p * 4));

  return (
    <section id="work" className="scroll-mt-16 bg-[#0f0f10] text-white">
      {still ? (
        <>
          <div className={`${wrap} pb-10 pt-24`}>
            <Kicker dark>Real websites I’ve built</Kicker>
            <h2 className="text-[2.4rem] font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-[3.6rem]">Step inside the work.</h2>
          </div>
          <StaticCards />
        </>
      ) : (
        <div ref={ref} className="relative h-[220vh] md:h-[520vh]">
          <div className="sticky top-0 h-[100svh] overflow-hidden">
            <div className="absolute inset-x-0 top-[11vh] z-10 px-5 text-center" style={{ opacity: 1 - Math.min(1, p / 0.12) }}>
              <Kicker dark>Real websites I’ve built</Kicker>
              <h2 className="text-[2.2rem] font-extrabold leading-none tracking-[-0.04em] sm:text-[4.2rem]">Step inside the work.</h2>
            </div>
            <div
              ref={lap}
              className="absolute left-1/2 top-[44%] w-[min(620px,78vw,92vh)] md:top-[62%] origin-[50%_42%] will-change-transform"
              style={{ transform: `translate(${t.laptop.x}%, ${t.laptop.y}%) scale(${t.laptop.s})`, opacity: t.laptop.o }}
            >
              <div className="rounded-[16px_16px_4px_4px] bg-[#2a2a2c] p-[2.2%]">
                <div className="aspect-[16/10] overflow-hidden rounded-md bg-white">
                  <img src={ETECH.img} alt="eTech website" className="h-full w-full object-cover object-top" />
                </div>
              </div>
              <div className="mx-[-6%] h-4 rounded-b-[18px] bg-gradient-to-b from-[#3a3a3d] to-[#1d1d1f]" />
            </div>
            <div
              className="absolute left-1/2 top-[38%] aspect-[9/19.5] h-[min(56vh,560px)] md:top-[52%] md:h-[min(66vh,560px)] rounded-[36px] bg-[#2a2a2c] p-[9px] will-change-transform"
              style={{ transform: `translate(calc(-50% + ${t.phone.off}px), -50%) rotate(${t.phone.rot}deg)`, opacity: t.phone.o }}
            >
              <LivePhoneSite mount={near} />
            </div>
            <Caption p={ETECH} show={t.cap === 1} />
            <Caption p={URIT} show={t.cap === 2} />
            <div className="absolute right-5 top-1/2 z-10 grid -translate-y-1/2 gap-2" aria-hidden>
              {[0, 1, 2, 3].map((i) => (
                <i key={i} className={`h-1.5 w-1.5 rounded-full transition ${i === dot ? 'scale-150 bg-white' : 'bg-[#444]'}`} />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
