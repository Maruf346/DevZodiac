import React, { useEffect, useState } from 'react';

const Hero: React.FC = () => {
  const [activeNodes, setActiveNodes] = useState<number[]>([]);
  
  useEffect(() => {
    // Animate nodes in a sequence for a learning path effect
    let nodeSequence = 0;
    
    const animateNodes = () => {
      const sequences = [
        [0], // Start
        [0, 1], // Connect first step
        [0, 1, 2], // Progress
        [0, 1, 2, 3], // Continue
        [0, 1, 2, 3, 4], // Expand knowledge
        [0, 1, 2, 3, 4, 5], // Complete path
        [], // Reset
      ];
      
      setActiveNodes(sequences[nodeSequence]);
      nodeSequence = (nodeSequence + 1) % sequences.length;
    };
    
    const interval = setInterval(animateNodes, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-32 pb-24 md:pt-40 md:pb-48 px-6 overflow-hidden">
      {/* Background visual element - subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>

      <div className="max-w-7xl mx-auto relative">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
          <div className="lg:w-2/3 max-w-4xl">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.4em] text-black/40 mb-6 transition-all">
              Est. 2025 — Engineering Excellence
            </span>
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter leading-[0.9] mb-8">
              DevZodiac <br /> Academy
            </h1>
            <p className="text-xl md:text-3xl text-black/70 mb-0 font-medium tracking-tight max-w-2xl leading-relaxed">
              Where developers grow.
            </p>
            <br /> 
            <p className="text-xl md:text-0.5xl text-black/70 mb-6 font-medium tracking-tight max-w-2xl leading-relaxed">
              Specialized technical education focused on backend architecture (Python & Django). 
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
          
          {/* Right side animated learning architecture */}
          <div className="lg:w-1/3 relative mt-8 lg:mt-10">
            <div className="relative w-full max-w-md lg:max-w-none ml-auto">
              {/* Main learning architecture diagram */}
              <div className="relative w-full aspect-square max-w-[400px] lg:max-w-[500px] xl:max-w-[550px] ml-auto">
                {/* Outer ring - Foundation */}
                <div className="absolute inset-0 rounded-full border-2 border-black/10 animate-spin-slow">
                  <div className="absolute top-1/2 left-0 w-2 h-2 bg-black/20 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                  <div className="absolute top-0 left-1/2 w-2 h-2 bg-black/20 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                </div>
                
                {/* Middle ring - Core Concepts */}
                <div className="absolute inset-[15%] rounded-full border border-black/15 animate-spin-reverse">
                  <div className="absolute top-0 left-1/2 w-3 h-3 bg-black/30 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                  <div className="absolute top-1/2 right-0 w-3 h-3 bg-black/30 rounded-full translate-x-1/2 -translate-y-1/2"></div>
                  <div className="absolute bottom-0 left-1/2 w-3 h-3 bg-black/30 rounded-full -translate-x-1/2 translate-y-1/2"></div>
                </div>
                
                {/* Inner core - Specialization */}
                <div className="absolute inset-[30%] rounded-full border-2 border-black/20">
                  {/* Python/Django Core */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-black/5 to-black/10 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-xs font-bold text-black/70">PY</div>
                        <div className="w-8 h-0.5 bg-black/40 mx-auto my-1"></div>
                        <div className="text-[10px] font-bold text-black/60">DJANGO</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Learning nodes */}
                {[
                  { label: "Fundamentals", angle: 0, color: "black/80" },
                  { label: "Architecture", angle: 60, color: "black/70" },
                  { label: "Databases", angle: 120, color: "black/60" },
                  { label: "APIs", angle: 180, color: "black/70" },
                  { label: "Security", angle: 240, color: "black/60" },
                  { label: "Deployment", angle: 300, color: "black/80" },
                ].map((node, index) => {
                  const radius = 42; // Percentage from center
                  const angleInRad = (node.angle * Math.PI) / 180;
                  const x = 50 + radius * Math.cos(angleInRad);
                  const y = 50 + radius * Math.sin(angleInRad);
                  
                  return (
                    <React.Fragment key={index}>
                      {/* Connection line from center */}
                      <div 
                        className={`absolute w-0.5 bg-black/20 origin-top-left transition-all duration-700 ${
                          activeNodes.includes(index) ? 'opacity-100' : 'opacity-30'
                        }`}
                        style={{
                          left: '50%',
                          top: '50%',
                          height: `${radius}%`,
                          transform: `rotate(${node.angle}deg)`,
                          transformOrigin: 'top left',
                        }}
                      />
                      
                      {/* Node */}
                      <div
                        className={`absolute w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-500 ${
                          activeNodes.includes(index)
                            ? 'bg-black scale-110 border-black shadow-lg'
                            : 'bg-white border-black/20'
                        }`}
                        style={{
                          left: `${x}%`,
                          top: `${y}%`,
                          transform: 'translate(-50%, -50%)',
                        }}
                      >
                        <div className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          activeNodes.includes(index) ? 'bg-white' : 'bg-black/40'
                        }`} />
                      </div>
                      
                      {/* Node label */}
                      <div 
                        className={`absolute text-[10px] font-bold uppercase tracking-wider transition-all duration-500 ${
                          activeNodes.includes(index) ? 'text-black opacity-100' : 'text-black/40 opacity-70'
                        }`}
                        style={{
                          left: `${x + (Math.cos(angleInRad) * 12)}%`,
                          top: `${y + (Math.sin(angleInRad) * 12)}%`,
                          transform: 'translate(-50%, -50%)',
                        }}
                      >
                        {node.label}
                      </div>
                    </React.Fragment>
                  );
                })}
                
                {/* Active learning path connections */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  {activeNodes.length > 1 && activeNodes.map((node, i) => {
                    if (i === 0) return null;
                    const prevNode = activeNodes[i - 1];
                    const radius = 42;
                    const prevAngle = (prevNode * 60 * Math.PI) / 180;
                    const currentAngle = (node * 60 * Math.PI) / 180;
                    
                    const x1 = 50 + radius * Math.cos(prevAngle);
                    const y1 = 50 + radius * Math.sin(prevAngle);
                    const x2 = 50 + radius * Math.cos(currentAngle);
                    const y2 = 50 + radius * Math.sin(currentAngle);
                    
                    return (
                      <line
                        key={`connection-${i}`}
                        x1={`${x1}%`}
                        y1={`${y1}%`}
                        x2={`${x2}%`}
                        y2={`${y2}%`}
                        stroke="black"
                        strokeWidth="1.5"
                        strokeOpacity="0.8"
                        className="transition-all duration-700"
                      />
                    );
                  })}
                </svg>
                
                {/* Floating knowledge particles */}
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={`particle-${i}`}
                    className={`absolute w-1.5 h-1.5 rounded-full bg-black/60 transition-all duration-1000 ${
                      activeNodes.length > 2 ? 'opacity-70' : 'opacity-20'
                    }`}
                    style={{
                      left: `${20 + (i * 15)}%`,
                      top: `${30 + (i * 10)}%`,
                      animation: `particle-float ${2 + i * 0.5}s ease-in-out infinite`,
                      animationDelay: `${i * 0.3}s`,
                    }}
                  />
                ))}
                
                {/* Progress indicator */}
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-48">
                  <div className="w-full h-0.5 bg-black/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-black transition-all duration-1000"
                      style={{ width: `${(activeNodes.length / 6) * 100}%` }}
                    />
                  </div>
                  <div className="text-center mt-2">
                    <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-black/60">
                      Learning Path: {activeNodes.length}/6
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Decorative corner elements */}
              <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-black/30"></div>
              <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-black/30"></div>
              
              {/* Legend */}
              <div className="mt-12 text-center">
                <div className="inline-flex items-center gap-6 px-6 py-3 bg-white/50 backdrop-blur-sm rounded-lg border border-black/5">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-black"></div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-black/70">Active Module</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-white border border-black/20"></div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-black/50">Upcoming</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes particle-float {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0.7;
          }
          33% {
            transform: translateY(-8px) translateX(4px);
            opacity: 0.9;
          }
          66% {
            transform: translateY(4px) translateX(-4px);
            opacity: 0.5;
          }
        }
        
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        @keyframes spin-reverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        .animate-spin-reverse {
          animation: spin-reverse 25s linear infinite;
        }
        
        @media (max-width: 1024px) {
          .lg\\:w-1\\/3 {
            width: 100%;
            max-width: 500px;
            margin: 2rem auto 0;
          }
          .lg\\:w-2\\/3 {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;