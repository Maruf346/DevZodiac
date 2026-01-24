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

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#e9e8e8]/80 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-9 h-9 bg-white rounded-lg shadow-sm border border-black/5 flex items-center justify-center p-2 transition-all duration-300 group-hover:bg-black group-hover:text-white">
            <LogoIcon className="w-full h-full" />
          </div>
          <span className="text-xl font-bold tracking-tighter">DevZodiac</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-10 text-[11px] font-bold uppercase tracking-[0.2em] text-black/60">
          <a href="#about" className="hover:text-black transition-colors">About</a>
          <a href="#focus" className="hover:text-black transition-colors">Expertise</a>
          <a href="#projects" className="hover:text-black transition-colors">Updates</a>
          <a href="mailto:devzodiacacademy@gmail.com" className="px-5 py-2.5 bg-black text-white hover:bg-black/80 transition-all">
            Contact
          </a>
        </nav>

        {/* Mobile menu (simplified for aesthetic) */}
        <button className="md:hidden flex flex-col gap-1.5 p-2" aria-label="Menu">
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-4 h-0.5 bg-black ml-auto"></span>
        </button>
      </div>
    </header>
  );
};

export default Header;