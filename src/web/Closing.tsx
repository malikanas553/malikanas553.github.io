import { profile } from '../data/profile';
import { Reveal, RiseText, mailto, wrap } from './kit';

export function Closing() {
  return (
    <footer className="pb-10 pt-28">
      <div className={wrap}>
        <RiseText
          className="wl-serif max-w-4xl text-[2.6rem] font-medium leading-[1.04] tracking-[-0.02em] text-[#1d1b18] sm:text-7xl"
          lines={['Let’s build something', 'you’re proud of.']}
        />
        <Reveal delay={0.15}>
          <a
            href={mailto('Hello Malik')}
            className="wl-serif mt-10 inline-block break-all text-2xl text-[#1d1b18] underline decoration-[#d4673a] decoration-2 underline-offset-8 transition hover:text-[#d4673a] sm:text-4xl"
          >
            {profile.email}
          </a>
        </Reveal>
        <div className="mt-24 flex flex-col gap-4 border-t border-[#e3ddd2] pt-6 text-sm text-[#8a8378] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {profile.name} · Sofia, Bulgaria</p>
          <div className="flex gap-6">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-[#1d1b18]">LinkedIn</a>
            <a href={profile.cv} target="_blank" rel="noreferrer" className="transition hover:text-[#1d1b18]">CV</a>
            <a href="#top" className="transition hover:text-[#1d1b18]">Back to top ↑</a>
          </div>
        </div>
        <p className="mt-4 text-xs text-[#a39d92]">Also an embedded engineer: switch to “Embedded” at the top to see that side.</p>
      </div>
    </footer>
  );
}
