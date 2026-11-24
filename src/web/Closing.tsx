import { profile } from '../data/profile';
import { h2, mailto, wrap } from './kit';

export function Closing() {
  return (
    <footer className="pb-10 pt-24">
      <div className={wrap}>
        <h2 className={`${h2} max-w-3xl text-[#121212]`}>Let’s build something you’re proud of.</h2>
        <a
          href={mailto('Hello Malik')}
          className="mt-8 inline-block min-h-[44px] break-all py-1 text-2xl font-semibold tracking-[-0.02em] text-[#2457ff] underline decoration-[#2457ff]/30 decoration-2 underline-offset-8 transition hover:decoration-[#2457ff] sm:text-4xl"
        >
          {profile.email}
        </a>
        <div className="mt-20 flex flex-col gap-2 border-t border-[#e4e1da] pt-6 text-sm text-[#6b6b6b] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {profile.name} · Sofia, Bulgaria</p>
          <div className="flex flex-wrap gap-x-6">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center transition hover:text-[#121212]">LinkedIn</a>
            <a href={profile.cv} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center transition hover:text-[#121212]">CV</a>
            <a href="#top" className="inline-flex min-h-[44px] items-center transition hover:text-[#121212]">Back to top ↑</a>
          </div>
        </div>
        <p className="mt-2 text-xs text-[#6b6b6b]">Also an embedded engineer: switch to “Embedded” at the top to see that side.</p>
      </div>
    </footer>
  );
}
