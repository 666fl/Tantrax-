import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { ALL_PRODUCTS } from '../constants/products';
import { useCurrency } from '../context/CurrencyContext';

export default function Home() {
  const featuredProducts = ALL_PRODUCTS.slice(0, 4);
  return (
    <main className="bg-brand-white">
      <Hero />
      
      {/* Heritage Ticker */}
      <div className="bg-brand-black/95 text-white/40 py-3 overflow-hidden border-y border-white/5">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
          className="flex whitespace-nowrap gap-24 text-[8px] uppercase tracking-[0.8em] font-bold"
        >
          {[...Array(10)].map((_, i) => (
            <span key={i} className="hover:text-brand-gold transition-colors duration-500 cursor-default">Handwoven in Bengal · TANTROX Heritage · Est. 2026</span>
          ))}
        </motion.div>
      </div>

      {/* Featured Collection */}
      <section className="max-w-7xl mx-auto px-8 py-40">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
          <div className="space-y-6">
            <span className="text-[9px] uppercase tracking-[0.6em] text-brand-gold font-bold opacity-60">The New Archive</span>
            <h2 className="text-6xl md:text-7xl font-display font-bold tracking-tighter">Heritage <br/><span className="italic font-light">Silhouettes</span></h2>
          </div>
          <Link to="/shop" className="text-[9px] uppercase tracking-[0.4em] font-bold border-b border-brand-black/10 pb-2 hover:text-brand-gold hover:border-brand-gold transition-all duration-500">
            View Collection
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-20">
          {featuredProducts.map((product) => (
            <div key={product.id} className="minimal-card p-2">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="bg-brand-white py-48 relative overflow-hidden border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-16"
          >
            <span className="text-5xl text-brand-gold/20 font-serif italic">✦</span>
            <h2 className="text-5xl md:text-8xl font-display font-bold leading-[0.9] tracking-tighter">
              "WHERE TANT <br/>MEETS THE STREET, <br/>
              <span className="italic font-light text-brand-gold/60">LUXURY FINDS ITS SOUL.</span>"
            </h2>
            <div className="flex flex-col items-center">
              <div className="w-16 h-px bg-brand-gold/20" />
            </div>
            <p className="text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto text-gray-400">
              TANTROX is a documentation of the new Indian identity. We re-imagine the hand-woven heritage of Bengal through architectural precision.
            </p>
            <Link 
              to="/about" 
              className="inline-block text-[9px] uppercase tracking-[0.5em] font-bold border border-brand-black/10 px-16 py-6 hover:bg-brand-black hover:text-white transition-all duration-700"
            >
              Explore the Vision
            </Link>
          </motion.div>
        </div>
        
        {/* Background Decorative Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 opacity-[0.02] pointer-events-none whitespace-nowrap">
          <span className="text-[20rem] font-display font-bold tracking-tighter">HERITAGE</span>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-48 bg-brand-black text-white relative overflow-hidden">
        <div className="max-w-xl mx-auto px-8 text-center space-y-16 relative z-10">
          <div className="space-y-6">
            <h3 className="text-5xl font-display font-bold tracking-tight">The Archive Subscription</h3>
            <p className="text-[9px] text-gray-500 uppercase tracking-[0.6em] font-bold">Private access to heritage drops.</p>
          </div>
          <form className="flex flex-col gap-10">
            <input 
              type="email" 
              placeholder="YOUR EMAIL ADDRESS" 
              className="w-full bg-transparent border-b border-white/10 py-6 text-[9px] tracking-[0.4em] focus:border-brand-gold outline-none transition-all duration-500 text-center"
            />
            <button className="text-[9px] uppercase tracking-[0.5em] font-bold bg-white text-brand-black px-16 py-6 hover:bg-brand-gold hover:text-white transition-all duration-700">
              Subscribe
            </button>
          </form>
        </div>
        
        {/* Decorative background element */}
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-gold/5 blur-[100px] rounded-full translate-x-1/2 translate-y-1/2" />
      </section>
    </main>
  );
}
