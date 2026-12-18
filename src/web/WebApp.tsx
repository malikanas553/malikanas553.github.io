import { Hero } from './Hero';
import { DeviceLab } from './DeviceLab';
import { About, Contact, Services, WorkList } from './Sections';

/*
 * Web side for freelance clients: poster hero, live sites in devices with a guided tour,
 * work list, services, about, then a dark contact section with the enquiry form.
 */
export default function WebApp() {
  return (
    <div className="relative overflow-x-clip bg-[#faf5eb] text-[#141210]">
      <main>
        <Hero />
        <DeviceLab />
        <WorkList />
        <Services />
        <About />
        <Contact />
      </main>
    </div>
  );
}
