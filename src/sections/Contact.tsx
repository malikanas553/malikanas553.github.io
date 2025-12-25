import { Mail, Linkedin, Github, Send } from 'lucide-react';
import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: contactRef, isVisible: contactVisible } = useScrollAnimation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Contact form submitted! (This handler is unused when posting to Formspree)');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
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

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div ref={headerRef} className={headerVisible ? 'fade-in-down' : 'opacity-0'}>
            <h2 className="text-4xl font-bold mb-4 text-center">Get In Touch</h2>
            <p className="text-center text-slate-300 mb-12 max-w-2xl mx-auto">
              I'm actively seeking internship opportunities for Summer 2026. Feel free to reach out if you'd like to discuss projects, opportunities, or just connect!
            </p>
          </div>

          <div ref={contactRef} className={`grid md:grid-cols-2 gap-8 ${contactVisible ? '' : ''}`}>
            <div className={contactVisible ? 'fade-in-left' : 'opacity-0'} style={{ animationDelay: contactVisible ? '0.1s' : '0s' }}>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>

              <div className="space-y-4">
                <a href="mailto:malikanas553@gmail.com" className="flex items-center gap-3 text-slate-300 hover:text-blue-400 transition-all duration-300 group hover-lift">
                  <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-all duration-300 group-hover:scale-110">
                    <Mail size={20} className="group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div>
                    <p className="font-semibold group-hover:text-blue-400 transition-colors duration-300">Email</p>
                    <p className="text-sm">malikanas553@gmail.com</p>
                  </div>
                </a>

                <a href="https://www.linkedin.com/in/malik-babiker" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-300 hover:text-blue-400 transition-all duration-300 group hover-lift">
                  <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-all duration-300 group-hover:scale-110">
                    <Linkedin size={20} className="group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div>
                    <p className="font-semibold group-hover:text-blue-400 transition-colors duration-300">LinkedIn</p>
                    <p className="text-sm">/in/malik-babiker</p>
                  </div>
                </a>

                <a href="https://github.com/malikanas553" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-300 hover:text-blue-400 transition-all duration-300 group hover-lift">
                  <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-all duration-300 group-hover:scale-110">
                    <Github size={20} className="group-hover:rotate-12 transition-transform duration-300" />
                  </div>
                  <div>
                    <p className="font-semibold group-hover:text-blue-400 transition-colors duration-300">GitHub</p>
                    <p className="text-sm">github.com/malikanas553</p>
                  </div>
                </a>
              </div>
            </div>

            <div className={contactVisible ? 'fade-in-right' : 'opacity-0'} style={{ animationDelay: contactVisible ? '0.2s' : '0s' }}>
              <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
              <form action="https://formspree.io/f/mpqzazvn" method="POST" className="space-y-4">
                <div className="stagger-child" style={{ animationDelay: contactVisible ? '0.3s' : '0s' }}>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-blue-500 focus:scale-105 text-white transition-all duration-300"
                    placeholder="Your name"
                  />
                </div>

                <div className="stagger-child" style={{ animationDelay: contactVisible ? '0.4s' : '0s' }}>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-blue-500 focus:scale-105 text-white transition-all duration-300"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="stagger-child" style={{ animationDelay: contactVisible ? '0.5s' : '0s' }}>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-blue-500 focus:scale-105 text-white transition-all duration-300 resize-none"
                    placeholder="Your message..."
                  />
                </div>

                <div className="stagger-child" style={{ animationDelay: contactVisible ? '0.6s' : '0s' }}>
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg hover:scale-105"
                  >
                    <Send size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-16 pt-8 border-t border-slate-800 text-center text-slate-400 relative z-10">
        <p className="fade-in">&copy; {new Date().getFullYear()} Malik Babiker. All rights reserved.</p>
      </footer>
    </section>
  );
}
