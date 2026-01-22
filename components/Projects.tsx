import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const ProjectItem: React.FC<{ title: string; category: string; year: string }> = ({ title, category, year }) => (
  <div className="group py-10 border-b border-black/10 flex flex-col md:flex-row md:items-center justify-between cursor-pointer transition-all duration-300 hover:bg-black hover:px-6">
    <div className="flex-1">
      <h4 className="text-3xl font-extrabold tracking-tighter text-black group-hover:text-white transition-colors">
        {title}
      </h4>
      <p className="text-[11px] text-black/40 group-hover:text-white/50 uppercase tracking-[0.2em] font-bold mt-2 transition-colors">
        {category}
      </p>
    </div>
    <div className="flex items-center gap-8 mt-6 md:mt-0">
      <span className="text-sm font-mono text-black/30 group-hover:text-white/30 transition-colors">
        {year}
      </span>
      <div className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center group-hover:border-white/20 transition-colors">
        <ArrowUpRight size={18} className="text-black group-hover:text-white transition-colors" />
      </div>
    </div>
  </div>
);

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.4em] text-black/40 mb-4">Curriculum & Content</h2>
            <h3 className="text-5xl font-black tracking-tighter">Recent Releases</h3>
          </div>
          <a href="#" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] border-b-2 border-black pb-1 hover:text-gray-500 hover:border-gray-500 transition-all">
            Browse All Content
          </a>
        </div>
        
        <div className="flex flex-col">
          <ProjectItem 
            title="Advanced DRF: Scaling to Millions" 
            category="Course / Backend Infrastructure" 
            year="2024" 
          />
          <ProjectItem 
            title="Python Concurrency Patterns" 
            category="Technical Series / Performance" 
            year="2024" 
          />
          <ProjectItem 
            title="Zodiac-Auth: Zero-Trust Identity" 
            category="Open Source / Security" 
            year="2023" 
          />
          <ProjectItem 
            title="The Microservices Strategy Guide" 
            category="Publication / Architecture" 
            year="2023" 
          />
        </div>
      </div>
    </section>
  );
};

export default Projects;