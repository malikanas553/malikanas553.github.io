import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function About() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div ref={headerRef} className={headerVisible ? 'fade-in-down' : 'opacity-0'}>
            <h2 className="text-4xl font-bold text-slate-800 mb-12 text-center">About Me</h2>
          </div>

          <div>
            <div ref={contentRef} className={`${contentVisible ? 'fade-in-right' : 'opacity-0'} space-y-4`}>
              <p className="text-lg text-slate-700 leading-relaxed hover:text-slate-900 transition-colors duration-300 group">
                I'm a final-year Electrical Engineering student with a strong focus on <strong>embedded software development, firmware engineering, and digital design</strong>.
              </p>

              <p className="text-lg text-slate-700 leading-relaxed hover:text-slate-900 transition-colors duration-300">
                My academic journey has equipped me with hands-on experience in microcontroller programming, FPGA development with HDL, embedded systems design,
                and hardware-software integration. I'm passionate about creating efficient, optimized firmware solutions and designing robust digital systems.
              </p>

              <p className="text-lg text-slate-700 leading-relaxed hover:text-slate-900 transition-colors duration-300">
                Currently seeking <strong>2026 internships</strong> in embedded software, firmware engineering, or digital design. Also exploring
                graduate programs to further develop expertise in these fields.
              </p>

              <div className="pt-4">
                <h3 className="text-xl font-semibold text-slate-800 mb-2 group-hover:text-blue-600 transition-colors duration-300">What I'm looking for:</h3>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-start stagger-child hover:text-slate-900 transition-colors duration-300 group cursor-default">
                    <span className="text-blue-600 mr-2 group-hover:scale-125 transition-transform duration-300 inline-block">•</span>
                    <span>Internships in embedded software, firmware engineering, or digital design</span>
                  </li>
                  <li className="flex items-start stagger-child hover:text-slate-900 transition-colors duration-300 group cursor-default">
                    <span className="text-blue-600 mr-2 group-hover:scale-125 transition-transform duration-300 inline-block">•</span>
                    <span>Graduate programs in embedded systems or digital design</span>
                  </li>
                  <li className="flex items-start stagger-child hover:text-slate-900 transition-colors duration-300 group cursor-default">
                    <span className="text-blue-600 mr-2 group-hover:scale-125 transition-transform duration-300 inline-block">•</span>
                    <span>Challenging projects working with microcontrollers, FPGAs, and real-time systems</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
