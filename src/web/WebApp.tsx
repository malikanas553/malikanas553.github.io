import { TopBar } from './TopBar';
import { Hero } from './Hero';
import { BuildLive } from './BuildLive';
import { FlyWork } from './FlyWork';
import { BeforeAfter } from './BeforeAfter';
import { About, Faq, Process, Services } from './Sections';
import { ChatBrief } from './ChatBrief';
import { Closing } from './Closing';

/*
 * Web side: written for (mostly non-technical) clients. Light page, plain language, and
 * interactive sections that keep pulling the visitor down to the brief.
 * Spec: docs/superpowers/specs/2026-11-24-web-side-interactive-design.md
 */
export default function WebApp() {
  return (
    <div className="relative overflow-x-clip text-[#121212]">
      <TopBar />
      <main>
        <Hero />
        <BuildLive />
        <FlyWork />
        <BeforeAfter />
        <Services />
        <Process />
        <About />
        <Faq />
        <ChatBrief />
        <Closing />
      </main>
    </div>
  );
}
