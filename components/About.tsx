import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 px-6 bg-white border-y border-black/5">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.3em] text-black/40 mb-6">Manifesto</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold tracking-tighter leading-tight">
            Bridging the gap between code and systems.
          </h3>
        </div>
        <div className="lg:col-span-7 space-y-8">
          <p className="text-xl text-black/80 leading-relaxed font-light">
            DevZodiac Academy is more than just another tutorial site. It is a refined educational platform for engineers who value precision, scalability, and deep technical understanding.
          </p>
          <p className="text-xl text-black/80 leading-relaxed font-light">
            We focus exclusively on the <b>Python & Django</b> ecosystem. By stripping away the noise of generalist education, we provide a project-based curriculum that mimics high-level industry environments.
          </p>
          <div className="pt-8 border-t border-black/5 grid grid-cols-2 gap-8">
            <div>
              <span className="block text-2xl font-bold tracking-tight">Backend First</span>
              <span className="text-sm text-black/50 uppercase tracking-widest font-bold">Priority</span>
            </div>
            <div>
              <span className="block text-2xl font-bold tracking-tight">Project Driven</span>
              <span className="text-sm text-black/50 uppercase tracking-widest font-bold">Philosophy</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;