import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-48 pb-24 md:pt-64 md:pb-48 px-6 overflow-hidden">
      {/* Background visual element - subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>

      <div className="max-w-7xl mx-auto relative">
        <div className="max-w-4xl">
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.4em] text-black/40 mb-6 transition-all">
            Est. 2024 — Engineering Excellence
          </span>
          <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-[0.9] mb-8">
            DevZodiac<br />Academy
          </h1>
          <p className="text-xl md:text-2xl text-black/70 mb-12 font-medium tracking-tight max-w-2xl leading-relaxed">
            Where developers grow. Specialized technical education focused on backend architecture, Python, and Django.
          </p>
          <div className="flex flex-col sm:flex-row gap-5">
            <button className="px-12 py-5 bg-black text-white text-[12px] font-bold uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300">
              Explore Content
            </button>
            <button className="px-12 py-5 border border-black/10 text-black text-[12px] font-bold uppercase tracking-[0.2em] hover:bg-white transition-all duration-300">
              Our Methodology
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;