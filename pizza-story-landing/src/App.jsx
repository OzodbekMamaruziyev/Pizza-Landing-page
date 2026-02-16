import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import CustomCursor from './components/CustomCursor';
import GlowParticles from './components/GlowParticles';
import Hero from './components/Hero';
import MainSequence from './components/MainSequence';
import Builder from './components/Builder';
import Menu from './components/Menu';
import Delivery from './components/Delivery';
import Preloader from './components/Preloader';
import Grain from './components/Grain';
import Marquee from './components/Marquee';
import 'lenis/dist/lenis.css';

function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      direction: 'vertical'
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-pizza-reddish selection:text-white overflow-hidden">

      {!loaded && <Preloader onComplete={() => setLoaded(true)} />}
      <Grain />
      <GlowParticles />
      <CustomCursor />

      <main className={`transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
        {/* Introduction */}
        <Hero />

        {/* The Central Experience: Storytelling & Visuals */}
        <MainSequence />

        <Marquee />

        {/* Interaction & Choice */}
        <Builder />

        {/* Product Selection */}
        <Menu />

        {/* Fulfillment */}
        <Delivery />
      </main>


      {/* Footer / Contact */}
      <footer className="py-40 bg-black text-center border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[400px] bg-pizza-reddish/5 blur-[150px] rounded-full -translate-y-1/2"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <span className="text-pizza-gold font-bold uppercase tracking-[0.6em] text-[10px] mb-8 block">Experience the Extraordinary</span>
          <h2 className="text-6xl md:text-[10rem] font-display font-bold mb-12 tracking-tighter leading-none">
            A STORY IN EVERY<br />
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-800">SINGLE BITE.</span>
          </h2>

          <div className="flex flex-col md:flex-row items-center justify-center gap-10 mt-20">
            <button className="magnetic group relative bg-white text-black px-12 py-6 rounded-full text-xl font-bold transition-all hover:scale-105 active:scale-95 overflow-hidden">
              <span className="relative z-10">RESERVE A TABLE</span>
              <div className="absolute inset-0 bg-pizza-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            </button>
            <button className="magnetic px-12 py-6 rounded-full text-xl font-bold border border-white/10 hover:border-white transition-all text-white/60 hover:text-white">
              VIEW FULL STORY
            </button>
          </div>

          <div className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-16 pt-20 border-t border-white/5">
            <div className="flex flex-col items-center md:items-start text-left">
              <span className="text-[10px] text-gray-700 tracking-[0.4em] uppercase mb-4 font-black">Location</span>
              <p className="text-gray-400 font-serif italic text-xl">Via dei Tribunali, 32<br />Napoli, Italy</p>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[10px] text-gray-700 tracking-[0.4em] uppercase mb-4 font-black">Contact</span>
              <p className="text-gray-400 font-serif italic text-xl">+39 081 123 4567<br />artisan@pizzastory.com</p>
            </div>
            <div className="flex flex-col items-center md:items-end text-right">
              <span className="text-[10px] text-gray-700 tracking-[0.4em] uppercase mb-4 font-black">Hours</span>
              <p className="text-gray-400 font-serif italic text-xl">Daily: 12:00 — 23:00<br />Sun: Closed</p>
            </div>
          </div>

          <div className="mt-20 text-[10px] uppercase tracking-[0.8em] text-gray-900 font-black">
            © 2026 PIZZA STORY. DESIGNED FOR THE ELITE.
          </div>
        </div>
      </footer>
    </div>
  );
}


export default App;
