import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Account from './pages/Account';
import Shop from './pages/Shop';
import { CurrencyProvider } from './context/CurrencyContext';
import { WishlistProvider } from './context/WishlistContext';

// Placeholder pages
const About = () => (
  <main className="pt-32 pb-24 px-6 bg-brand-white min-h-screen">
    <div className="max-w-4xl mx-auto space-y-16">
      <section className="text-center space-y-8">
        <h1 className="text-5xl md:text-7xl font-display font-bold">The Vision</h1>
        <div className="w-24 h-px bg-brand-saffron mx-auto" />
        <p className="text-xl font-light leading-relaxed text-gray-600">
          Tantrax is the definitive <span className="text-brand-saffron font-bold">Indian Luxury Streetwear</span> brand. We bridge the gap between ancient Indian heritage and the raw energy of modern urban chaos.
        </p>
      </section>

      <div className="aspect-video overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 border border-gray-100">
        <img 
          src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=2000" 
          alt="Indian Streetwear Studio" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl font-display font-bold italic">"We are the architects of a new Indian identity. Streetwear is our medium, luxury is our standard."</h2>
        </div>
        <div className="text-sm text-gray-600 leading-relaxed font-light space-y-4">
          <p>
            Every Tantrax piece is a collision of worlds. We use hand-loomed silks from Varanasi and Zardosi embroidery from Lucknow, re-imagined through architectural silhouettes and tactical utility.
          </p>
          <p>
            Based in the vibrant heart of India, we are not just making clothes; we are documenting the evolution of a global superpower through the lens of high-fashion streetwear.
          </p>
        </div>
      </section>
    </div>
  </main>
);
const Cart = () => <div className="pt-32 px-6 max-w-7xl mx-auto">Cart Page Coming Soon</div>;

export default function App() {
  const [cursorPos, setCursorPos] = React.useState({ x: 0, y: 0 });

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <CurrencyProvider>
      <WishlistProvider>
        <Router>
          <div className="min-h-screen flex flex-col cursor-none">
            {/* Custom Cursor Ring */}
            <div 
              className="custom-cursor-ring"
              style={{ left: cursorPos.x, top: cursorPos.y }}
            />

            <Navbar />
            <div className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/about" element={<About />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/account" element={<Account />} />
              </Routes>
            </div>
            <footer className="bg-brand-black text-white py-32 px-8 border-t border-white/5">
              <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-20">
                <div className="col-span-1 md:col-span-2 space-y-10">
                  <div className="flex flex-col">
                    <h2 className="text-4xl font-display font-bold tracking-[0.3em] mb-4">TANTROX</h2>
                  </div>
                  <p className="text-gray-500 text-xs max-w-xs leading-relaxed font-light uppercase tracking-widest">
                    The definitive Indian heritage luxury brand. Architectural precision meets the hand-woven soul of Bengal.
                  </p>
                  <div className="flex items-center gap-6 text-brand-gold/40">
                    <span className="text-3xl font-serif italic">✦</span>
                    <span className="text-[9px] uppercase tracking-[0.5em] font-bold">Est. 2026</span>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-[9px] uppercase tracking-[0.6em] font-bold mb-10 text-brand-gold/60">Client Services</h4>
                  <ul className="space-y-5 text-[9px] text-gray-500 uppercase tracking-[0.4em] font-medium">
                    <li><a href="#" className="hover:text-brand-gold transition-all duration-500">Private Appointments</a></li>
                    <li><a href="#" className="hover:text-brand-gold transition-all duration-500">Heritage Logistics</a></li>
                    <li><a href="#" className="hover:text-brand-gold transition-all duration-500">The Archive</a></li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-[9px] uppercase tracking-[0.6em] font-bold mb-10 text-brand-gold/60">Legal</h4>
                  <ul className="space-y-5 text-[9px] text-gray-500 uppercase tracking-[0.4em] font-medium">
                    <li><a href="#" className="hover:text-brand-gold transition-all duration-500">Privacy Policy</a></li>
                    <li><a href="#" className="hover:text-brand-gold transition-all duration-500">Terms of Service</a></li>
                  </ul>
                </div>
              </div>
              
              <div className="max-w-7xl mx-auto mt-32 pt-12 border-t border-white/5 text-[7px] text-gray-600 uppercase tracking-[0.6em] text-center">
                © 2026 TANTROX. ALL RIGHTS RESERVED. MADE IN INDIA.
              </div>
            </footer>
          </div>
        </Router>
      </WishlistProvider>
    </CurrencyProvider>
  );
}
