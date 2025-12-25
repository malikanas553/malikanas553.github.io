import Button from '../components/Button';
import { ChevronDown } from 'lucide-react';
import profileImg from '../assets/profile.jpg';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Hero() {
  const { ref: profileRef, isVisible: profileVisible } = useScrollAnimation();
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      <div className="absolute inset-0 opacity-10 animate-pulse">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px),
            linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          animation: 'moveGrid 20s linear infinite'
        }}></div>
      </div>

      <style>{`
        @keyframes moveGrid {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
      `}</style>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div ref={profileRef} className={`mx-auto my-6 w-48 h-48 rounded-full overflow-hidden bg-gradient-to-br from-blue-400 to-slate-600 flex items-center justify-center shadow-xl hover-lift transition-all duration-300 ${profileVisible ? 'scale-in' : 'opacity-0'}`}>
            <img src={profileImg} alt="Profile photo — Malik Babiker" className="w-full h-full object-cover" />
          </div>
          <div className="fade-in-down mb-4">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 inline-block">
              <span
                className="typing"
                style={{ ['--ch' as any]: 13, ['--speed' as any]: '0.06s' }}
                aria-label="Name: Malik Babiker"
              >
                Malik Babiker
              </span>
            </h1>
          </div>

          <div className="fade-in-up" style={{ animationDelay: '0.2s' }}>
            <p className="text-xl md:text-2xl text-blue-400 mb-6 font-semibold">
              <span
                className="typing title-typing"
                style={{ ['--ch' as any]: 56, ['--speed' as any]: '0.03s', animationDelay: '0.9s' }}
                aria-label="Title: Final Year Electrical Engineering Student"
              >
                Final Year Electrical Engineering Student | Embedded Software & Digital Design
              </span>
            </p>
          </div>

          <div className="fade-in-up" style={{ animationDelay: '0.4s' }}>
            <p className="text-lg text-slate-300 mb-4 max-w-2xl mx-auto leading-relaxed">
              Final year electrical engineering student passionate about embedded software development and digital design. Experienced in firmware programming, microcontroller design, and HDL development. Actively seeking 2026 internships and exploring graduate programs to deepen expertise in embedded systems and digital design.
            </p>
          </div>

         
            <div className="fade-in-up" style={{ animationDelay: '0.6s' }}>
            <p className="text-slate-400 mb-8">
              📍 Cairo, Egypt
            </p>
          </div>
     

          <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in-up" style={{ animationDelay: '0.8s' }}>
            <div className="hover-lift">
              <Button onClick={scrollToProjects} variant="primary">
                View My Projects
              </Button>
            </div>
            <div className="hover-lift">
              <Button href="#" variant="secondary">
                Download Resume
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-white opacity-50 hover:opacity-100 transition-opacity duration-300" size={32} />
      </div>
    </section>
  );
}
