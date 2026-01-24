import React from 'react';

const LogoIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={className} 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      d="M30 35L15 50L30 65" 
      stroke="currentColor" 
      strokeWidth="10" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
    <path 
      d="M58 25L42 75" 
      stroke="currentColor" 
      strokeWidth="10" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
    <path 
      d="M70 35L85 50L70 65" 
      stroke="currentColor" 
      strokeWidth="10" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
  </svg>
);

const Footer: React.FC = () => {
  return (
    <footer className="py-24 px-6 border-t border-black/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white rounded-lg shadow-sm border border-black/5 flex items-center justify-center p-2">
              <LogoIcon className="w-full h-full text-black" />
            </div>
            <div>
              <span className="block text-lg font-bold tracking-tighter">DevZodiac Academy</span>
              <span className="text-[10px] text-black/40 font-bold uppercase tracking-[0.2em]">Engineering Excellence</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-10">
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-black/30">Connect</span>
              <div className="flex gap-6 text-[11px] font-bold uppercase tracking-[0.1em]">
                <a href="https://github.com/Maruf346" className="hover:text-black/50 transition-colors">GitHub</a>
                <a href="https://www.linkedin.com/in/marufcse318/" className="hover:text-black/50 transition-colors">LinkedIn</a>
                <a href="https://mobile.twitter.com/MdMaruf11413139" className="hover:text-black/50 transition-colors">Twitter</a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-20 pt-10 border-t border-black/5 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-[10px] text-black/40 font-bold uppercase tracking-[0.3em]">
            &copy; {new Date().getFullYear()} DevZodiac. Built for high-performance engineers.
          </p>
          <p className="text-[10px] text-black/40 font-bold uppercase tracking-[0.3em]">
            Designed by DevZodiac Inc.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;