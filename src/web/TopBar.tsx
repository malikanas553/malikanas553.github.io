import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const LINKS = [
  ['Work', '#work'],
  ['Services', '#services'],
  ['Before & after', '#before-after'],
  ['How it works', '#process'],
  ['FAQ', '#faq'],
];

/**
 * Desktop: a bar along the top (the mode toggle sits in its centre), which gains a paper
 * background once you scroll. Phones: just a floating "Let's talk" button after the hero,
 * since the toggle already takes the top of the screen.
 */
export function TopBar() {
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 24);
      setPastHero(window.scrollY > window.innerHeight * 0.7);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] hidden transition-all duration-300 md:block ${
          scrolled ? 'border-b border-[#e4e1da] bg-[#f6f5f2]/90 backdrop-blur-sm' : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-[60px] max-w-6xl items-center justify-between px-8">
          <a href="#top" className="text-[17px] font-extrabold tracking-[-0.03em] text-[#121212]">
            Malik Babiker
          </a>
          <nav className="flex items-center gap-6 text-sm text-[#6b6b6b]">
            {LINKS.map(([l, h]) => (
              <a key={h} href={h} className="hidden transition hover:text-[#121212] xl:inline">
                {l}
              </a>
            ))}
            <a href="#brief" className="inline-flex min-h-[40px] items-center rounded-xl bg-[#121212] px-4 font-semibold text-white transition hover:bg-[#2457ff]">
              Let’s talk
            </a>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {pastHero && (
          <motion.a
            href="#brief"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed bottom-4 right-4 z-[60] inline-flex min-h-[48px] items-center rounded-xl bg-[#121212] px-5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(20,20,20,0.25)] md:hidden"
          >
            Let’s talk →
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
