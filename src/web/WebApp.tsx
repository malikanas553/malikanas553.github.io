import { TopBar } from './TopBar';
import { Hero } from './Hero';
import { YourBusiness } from './YourBusiness';
import { Work } from './Work';
import { Services } from './Services';
import { About, Process, Promises } from './Story';
import { Faq } from './Faq';
import { Brief } from './Brief';
import { Closing } from './Closing';

/*
 * Web side: written for (mostly non-technical) clients. Light paper theme, plain language,
 * and a story that keeps nudging the visitor to the next section and finally to the brief.
 * Facts come only from the CV / LinkedIn / old portfolio.
 */
export default function WebApp() {
  return (
    <div className="wl-grain relative overflow-x-clip text-[#1d1b18]">
      <TopBar />
      <main className="relative z-[2]">
        <Hero />
        <YourBusiness />
        <Work />
        <Services />
        <Promises />
        <Process />
        <About />
        <Faq />
        <Brief />
        <Closing />
      </main>
    </div>
  );
}
