import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const LINKS = [
  ['Work', '#work'],
  ['Services', '#services'],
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
          scrolled ? 'border-b border-[#e3ddd2] bg-[#f5f1ea]/90 backdrop-blur-sm' : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-[60px] max-w-6xl items-center justify-between px-8">
          <a href="#top" className="wl-serif text-lg font-semibold tracking-tight text-[#1d1b18]">
            Malik Babiker
          </a>
          <nav className="flex items-center gap-6 text-sm text-[#5f5a52]">
            {LINKS.map(([l, h]) => (
              <a key={h} href={h} className="hidden transition hover:text-[#1d1b18] xl:inline">
                {l}
              </a>
            ))}
            <a href="#brief" className="rounded-full bg-[#1d1b18] px-4 py-2 text-[#fffdf9] transition hover:bg-[#d4673a]">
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
            className="fixed bottom-4 right-4 z-[60] rounded-full bg-[#1d1b18] px-5 py-3 text-sm font-medium text-[#fffdf9] shadow-[0_8px_24px_rgba(40,30,20,0.25)] md:hidden"
          >
            Let’s talk →
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
