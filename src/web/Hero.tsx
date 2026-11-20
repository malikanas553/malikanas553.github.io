import { useState } from 'react';
import { motion } from 'framer-motion';
import { Arrow, RiseText, Scribble, btnGhost, btnPrimary, wrap } from './kit';

export function Hero() {
  // hand-set line breaks only where the column is wide enough; on smaller screens let it wrap naturally
  const [wide] = useState(() => window.innerWidth >= 1024);
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-24 md:pb-24 md:pt-36">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-10`}>
        <div className="min-w-0">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 text-sm text-[#5f5a52]"
          >
            <span className="h-2 w-2 rounded-full bg-[#8a9a74]" />
            Taking on new projects
          </motion.p>

          <RiseText
            as="h1"
            className="wl-serif text-[2.6rem] font-medium leading-[1.04] tracking-[-0.02em] text-[#1d1b18] sm:text-6xl lg:text-[3.7rem] xl:text-[4.4rem]"
            lines={
              wide
                ? [
                    'Websites that make',
                    'your business look',
                    <>
                      as good as it <Scribble>really is.</Scribble>
                    </>,
                  ]
                : [
                    <>
                      Websites that make your business look as good as it <Scribble>really is.</Scribble>
                    </>,
                  ]
            }
          />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-[#5f5a52]"
          >
            I design and build websites for small businesses, courses and startups, so customers trust you the moment they land on your page.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.6 }} className="mt-9 flex flex-wrap gap-3">
            <a href="#work" className={btnPrimary}>
              See my work
            </a>
            <a href="#brief" className={btnGhost}>
              Tell me about your project
            </a>
          </motion.div>

          <motion.a
            href="#your-business"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mt-10 inline-flex items-center gap-1 text-[#8a8378] transition hover:text-[#d4673a]"
          >
            <span className="wl-hand text-[1.45rem] leading-none">psst… see what your business could look like</span>
            <Arrow className="h-8 w-12 shrink-0 translate-y-2" d="M5 10 C 30 10, 60 20, 80 45" head="M68 42 L81 46 L80 32" />
          </motion.a>
        </div>

        {/* polaroid */}
        <motion.div
          initial={{ opacity: 0, rotate: 0, y: 30 }}
          animate={{ opacity: 1, rotate: 3, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ rotate: 0, scale: 1.02 }}
          className="relative mx-auto w-[78%] max-w-[380px] sm:w-[62%] lg:w-full"
        >
          <span className="absolute -top-3 left-1/2 z-10 h-7 w-24 -translate-x-1/2 -rotate-3 bg-[#e9dcc4]/80" aria-hidden />
          <div className="bg-[#fffdf9] p-3 pb-16 shadow-[0_18px_40px_rgba(60,40,20,0.16),0_2px_6px_rgba(60,40,20,0.08)]">
            <img src="/media/profile.jpg" alt="Malik Babiker" className="aspect-square w-full object-cover object-[50%_35%]" />
            <p className="wl-hand absolute bottom-4 left-0 right-0 text-center text-[1.7rem] leading-none text-[#3a362f]">Hi, I’m Malik 👋</p>
          </div>
          <p className="wl-hand absolute -bottom-10 right-2 rotate-[-3deg] text-xl text-[#8a8378]">(based in Sofia)</p>
        </motion.div>
      </div>
    </section>
  );
}
