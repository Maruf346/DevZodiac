import React from 'react';
import { Server, Terminal, GraduationCap, FileText } from 'lucide-react';

const FocusCard: React.FC<{ icon: React.ReactNode; title: string; desc: string }> = ({ icon, title, desc }) => (
  <div className="group p-12 border border-black/5 hover:border-black transition-all duration-500 bg-transparent flex flex-col h-full">
    <div className="mb-8 text-black transition-transform duration-500 group-hover:-translate-y-1">
      {icon}
    </div>
    <h4 className="text-2xl font-extrabold mb-4 tracking-tight">{title}</h4>
    <p className="text-black/50 text-base leading-relaxed font-medium">{desc}</p>
    <div className="mt-auto pt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
      <span className="text-[10px] font-black uppercase tracking-[0.2em] border-b border-black">Learn more</span>
    </div>
  </div>
);

const FocusAreas: React.FC = () => {
  return (
    <section id="focus" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.4em] text-black/40 mb-4">Domain Focus</h2>
          <h3 className="text-4xl font-black tracking-tighter">Core Competencies</h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-black/5 border border-black/5">
          <div className="bg-[#e9e8e8]">
            <FocusCard 
              icon={<Server size={32} strokeWidth={1.5} />} 
              title="Backend Architecture" 
              desc="Building resilient server-side systems designed for performance and reliability."
            />
          </div>
          <div className="bg-[#e9e8e8]">
            <FocusCard 
              icon={<Terminal size={32} strokeWidth={1.5} />} 
              title="Django & APIs" 
              desc="Mastering Python's premier web framework for building secure, modern web services."
            />
          </div>
          <div className="bg-[#e9e8e8]">
            <FocusCard 
              icon={<GraduationCap size={32} strokeWidth={1.5} />} 
              title="Engineering Mentor" 
              desc="Translating complex architectural patterns into actionable knowledge for teams."
            />
          </div>
          <div className="bg-[#e9e8e8]">
            <FocusCard 
              icon={<FileText size={32} strokeWidth={1.5} />} 
              title="Technical Logic" 
              desc="Crafting engineering documentation that is as clean as the code it describes."
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FocusAreas;