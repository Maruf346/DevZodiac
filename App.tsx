
import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import FocusAreas from './components/FocusAreas';
import Projects from './components/Projects';
import Footer from './components/Footer';

const App: React.FC = () => {
  // Simple fade-in effect on mount for the whole page
  useEffect(() => {
    document.body.classList.add('opacity-0');
    setTimeout(() => {
      document.body.classList.add('transition-opacity', 'duration-1000');
      document.body.classList.remove('opacity-0');
    }, 100);
  }, []);

  return (
    <div className="min-h-screen selection:bg-black selection:text-white">
      <Header />
      <main>
        <Hero />
        <About />
        <FocusAreas />
        <Projects />
      </main>
      <Footer />
    </div>
  );
};

export default App;
