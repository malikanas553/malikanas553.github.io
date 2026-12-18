import { useState, type MouseEvent } from 'react';
import { useReducedMotion } from 'framer-motion';
import { profile } from '../data/profile';
import { SITES } from './tour';
import { focus, mailto, wrap } from './kit';
import { ChatBrief } from './ChatBrief';

export type Need = 'site' | 'forms' | 'dashboard' | 'refresh';

/** Tells the enquiry form which need to pre-select, then scrolls to it. */
export function pickNeed(n: Need) {
  window.dispatchEvent(new CustomEvent<Need>('brief:need', { detail: n }));
  document.getElementById('brief')?.scrollIntoView({ behavior: 'smooth' });
}

const label = 'text-[13px] font-semibold uppercase tracking-[0.18em] text-[#6e665c]';
const big = 'text-[clamp(2.4rem,5.5vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.045em]';

/** Huge text rows; hovering shows a preview that follows the cursor. */
export function WorkList() {
  const still = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
  return (
    <section className="pb-24" onMouseMove={move}>
      <div className={wrap}>
        <ul className="border-t border-[#d8cfbf]">
          {SITES.map((s, i) => (
            <li key={s.id} className="border-b border-[#d8cfbf]">
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                className={`group flex items-center justify-between gap-6 py-8 transition-[padding] hover:px-4 sm:py-12 ${focus}`}
              >
                <span className="text-[clamp(2.6rem,8vw,6.5rem)] font-semibold leading-none tracking-[-0.05em] transition group-hover:opacity-50">{s.name}</span>
                <span className="text-sm text-[#6e665c] sm:text-base">{i === 0 ? 'Online learning' : 'Title & closing'} ↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      {!still && (
        <img
          src={hover === null ? SITES[0].img : SITES[hover].img}
          alt=""
          aria-hidden
          className="pointer-events-none fixed z-40 hidden w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-xl shadow-2xl transition-[opacity,transform] duration-300 md:block"
          style={{ left: pos.x, top: pos.y, opacity: hover === null ? 0 : 1, transform: `translate(-50%,-50%) scale(${hover === null ? 0.6 : 1})` }}
        />
      )}
    </section>
  );
}

const SERVICES: { id: Need; title: string; text: string }[] = [
  { id: 'site', title: 'Websites that bring customers', text: 'A clear, fast site that explains what you do and makes getting in touch easy.' },
  { id: 'forms', title: 'Bookings, sign-ups & forms', text: 'People book, register or message you from your site, straight to your inbox.' },
  { id: 'dashboard', title: 'Dashboards & web apps', text: 'Manage content, customers and sign-ups yourself. Built with Vue and Laravel.' },
  { id: 'refresh', title: 'Fix or refresh your site', text: 'Dated, slow or broken on phones? I’ll bring it up to date.' },
];

export function Services() {
  return (
    <section id="services" className="border-t border-[#e8e0d2] py-24">
      <div className={wrap}>
        <p className={label}>What I can do for you</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <div key={s.id} className="flex flex-col rounded-2xl border border-[#e8e0d2] bg-white p-6 transition hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(20,18,16,0.08)]">
              <span className="text-sm font-bold text-[#b4471f]">0{i + 1}</span>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-2 flex-1 text-[#6e665c]">{s.text}</p>
              <button type="button" onClick={() => pickNeed(s.id)} className={`mt-5 min-h-[44px] self-start font-semibold underline decoration-[#b4471f] decoration-2 underline-offset-4 hover:text-[#b4471f] ${focus}`}>
                Tell me about it →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="border-t border-[#e8e0d2] py-24">
      <div className={`${wrap} grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-center`}>
        <img src="/media/profile.jpg" alt="Malik Babiker" className="aspect-[4/5] w-full max-w-sm rounded-2xl object-cover" />
        <div>
          <p className={label}>About</p>
          <h2 className={`${big} mt-4`}>An engineer who cares about the details.</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#4f4942]">
            I’m a full-stack web developer and electrical engineer, with First Class Honours from Coventry University. I’m based in Sofia and work with clients
            worldwide. You talk to me directly, in plain English, and you see your site grow as it’s built.
          </p>
          <p className="mt-6 text-[15px] font-medium tracking-wide">Vue.js · Laravel · PHP · MySQL · Firebase · JavaScript</p>
          <a href="?mode=embedded" className={`mt-8 inline-block text-[#6e665c] underline underline-offset-4 hover:text-[#b4471f] ${focus}`}>
            Psst — I’m also an embedded engineer →
          </a>
        </div>
      </div>
    </section>
  );
}

const darkPill = `inline-flex min-h-[52px] items-center rounded-full border border-[#3a3531] px-6 text-[15px] font-medium transition hover:bg-white hover:text-[#141210] ${focus}`;

export function Contact() {
  return (
    <section id="contact" className="bg-[#141210] pt-24 text-white">
      <div className={wrap}>
        <h2 className="text-[clamp(3rem,10vw,8.5rem)] font-semibold leading-[0.92] tracking-[-0.05em]">Let’s work together</h2>
        <div className="mt-10 flex flex-wrap gap-3 border-b border-[#2e2a27] pb-14">
          <a href={mailto('Hello Malik')} className={darkPill}>{profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={darkPill}>LinkedIn ↗</a>
        </div>
      </div>
      <ChatBrief />
      <div className={`${wrap} flex flex-col gap-2 border-t border-[#2e2a27] py-8 text-sm text-[#a39b90] sm:flex-row sm:justify-between`}>
        <p>© 2026 Malik Babiker · Sofia, BG</p>
        <a href="#top" className={`hover:text-white ${focus}`}>Back to top ↑</a>
      </div>
    </section>
  );
}
