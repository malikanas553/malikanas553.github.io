import { ExternalLink, Github } from 'lucide-react';
import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface ProjectCardProps {
  title: string;
  overview: string;
  tech: string[];
  highlights: string[];
  link?: string;
  github?: string;
  image?: string;
}

export default function ProjectCard({ title, overview, tech, highlights, link, github, image }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200 hover-lift ${
        isVisible ? 'fade-in-up' : 'opacity-0'
      }`}
    >
      {image && (
        <div className="relative h-48 overflow-hidden bg-slate-200 group">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
      )}
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2 group">
          <span className="group-hover:text-blue-600 transition-colors duration-300">
            {title}
          </span>
        </h3>
        <p className="text-slate-600 mb-3">{overview}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {tech.map((item, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-100 hover:scale-105 transition-all duration-200 cursor-default"
            >
              {item}
            </span>
          ))}
        </div>

        {isExpanded && (
          <div className="mb-4 space-y-2 animate-in">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="flex items-start stagger-child"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <span className="text-blue-600 mr-2">•</span>
                <p className="text-slate-700 text-sm">{highlight}</p>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mt-4">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-all duration-200 hover:translate-x-1"
          >
            {isExpanded ? 'Show less' : 'Learn more'}
          </button>

          <div className="flex gap-3">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-blue-600 transition-all duration-300 hover:scale-125 inline-block"
              >
                <Github size={20} />
              </a>
            )}
            {link && (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-blue-600 transition-all duration-300 hover:scale-125 inline-block"
              >
                <ExternalLink size={20} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
