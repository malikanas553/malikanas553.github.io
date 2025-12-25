import SkillTag from '../components/SkillTag';
import { Cpu, Code, Wrench } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Skills() {
  const skillCategories = [
    {
      title: "Electrical & Hardware",
      icon: <Cpu size={32} />,
      skills: [
        "Circuit Design",
        "PCB Layout",
        "STM32",
        "ESP32",
        "TM4C ARM",
        "Oscilloscopes",
        "Signal Processing",
        "Control Systems"
      ]
    },
    {
      title: "Programming & Software",
      icon: <Code size={32} />,
      skills: [
        "C/C++",
        "Python",
        "MATLAB",
        "Simulink",
        "JavaScript",
        "HTML",
        "CSS",
        "Git",
        "Embedded C"
      ]
    },
    {
      title: "Tools & Platforms",
      icon: <Wrench size={32} />,
      skills: [
        "Altium Designer",
        "Proteus",
        "LTspice",
        "VS Code",
        "Linux",
        "STM32CubeIDE",
      ]
    }
  ];

  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();

  return (
    <section id="skills" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div ref={headerRef} className={headerVisible ? 'fade-in-down' : 'opacity-0'}>
            <h2 className="text-4xl font-bold text-slate-800 mb-4 text-center">Technical Skills</h2>
            <p className="text-center text-slate-600 mb-12 max-w-2xl mx-auto">
              A comprehensive toolkit spanning electrical engineering, programming, and industry-standard tools.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <SkillCategory key={index} category={category} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillCategory({ category, index }: { category: any; index: number }) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`bg-white rounded-lg shadow-md p-6 hover-lift transition-all duration-300 ${
        isVisible ? 'fade-in-up' : 'opacity-0'
      }`}
      style={{ transitionDelay: isVisible ? `${index * 0.1}s` : '0s' }}
    >
      <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-lg mb-4 mx-auto hover:bg-blue-200 hover:scale-110 transition-all duration-300 cursor-default group">
        <div className="text-blue-600 group-hover:text-blue-700">
          {category.icon}
        </div>
      </div>
      <h3 className="text-xl font-bold text-slate-800 mb-4 text-center group">
        <span className="group-hover:text-blue-600 transition-colors duration-300">
          {category.title}
        </span>
      </h3>
      <div className="flex flex-wrap gap-2 justify-center">
        {category.skills.map((skill, skillIndex) => (
          <div key={skillIndex} className="stagger-child" style={{ animationDelay: isVisible ? `${skillIndex * 0.05}s` : '0s' }}>
            <SkillTag skill={skill} />
          </div>
        ))}
      </div>
    </div>
  );
}
