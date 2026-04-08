import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex flex-col lg:flex-row bg-brand-white">
      {/* Left: Editorial Content */}
      <div className="flex-1 flex flex-col justify-center px-8 lg:px-32 py-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-12">
            <span className="text-brand-gold text-[9px] uppercase tracking-[0.6em] font-bold opacity-80">The Heritage Collection</span>
          </div>
          <h1 className="text-7xl md:text-8xl lg:text-[10rem] font-display font-bold mb-12 leading-[0.8] tracking-tighter">
            Where Tant <br/>
            <span className="italic font-light text-brand-gold/80">meets the</span> <br/>
            Street
          </h1>
          <p className="text-xs md:text-sm font-light tracking-[0.3em] uppercase mb-16 max-w-sm text-gray-400 leading-relaxed">
            Architectural precision meets the hand-woven soul of Bengal. A new identity in luxury.
          </p>
          
          <div className="flex flex-col sm:flex-row items-start gap-10">
            <Link 
              to="/shop" 
              className="group relative px-16 py-6 bg-brand-black text-white text-[9px] uppercase tracking-[0.4em] font-bold overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-brand-gold/10"
            >
              <span className="relative z-10 group-hover:text-brand-black transition-colors duration-700">Shop the Collection</span>
              <div className="absolute inset-0 bg-brand-gold translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[0.16,1,0.3,1]" />
            </Link>
          </div>
        </motion.div>

        {/* Decorative Glyph */}
        <div className="absolute bottom-16 left-32 hidden lg:block">
          <span className="text-5xl text-brand-gold/10 font-serif italic">✦</span>
        </div>
      </div>

      {/* Right: Visual Heritage */}
      <div className="flex-1 relative h-[60vh] lg:h-full overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=2070" 
            alt="Indian Luxury Heritage" 
            className="w-full h-full object-cover grayscale brightness-110 contrast-110 hover:grayscale-0 transition-all duration-1500 ease-in-out"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-gold/5 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-white via-transparent to-transparent opacity-40" />
        </motion.div>
        
        {/* Heritage Tagline Overlay */}
        <div className="absolute bottom-16 right-16 text-right hidden lg:block">
          <p className="text-[9px] uppercase tracking-[0.8em] text-white/40 font-bold hover:text-white/100 transition-colors duration-700">
            Handwoven in Bengal · Est. 2026
          </p>
        </div>
      </div>

      {/* Vertical Rail Text */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 hidden lg:block z-20">
        <p className="writing-mode-vertical rotate-180 text-[7px] uppercase tracking-[1em] text-gray-200 font-bold">
          Heritage x Architectural x TANTROX
        </p>
      </div>
    </section>
  );
}
