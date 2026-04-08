import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, User, Menu, X, Search, Heart } from 'lucide-react';
import { auth } from '../lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { useCurrency } from '../context/CurrencyContext';
import { useWishlist } from '../context/WishlistContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const { currency, setCurrency } = useCurrency();
  const { wishlist } = useWishlist();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    const unsubscribe = onAuthStateChanged(auth, (u) => setUser(u));
    return () => {
      window.removeEventListener('scroll', handleScroll);
      unsubscribe();
    };
  }, []);

  const navLinks = [
    { name: 'Collections', href: '/shop' },
    { name: 'Editorial', href: '/editorial' },
    { name: 'Brand Story', href: '/about' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-700 ${isScrolled ? 'bg-brand-white/80 backdrop-blur-lg py-3 shadow-[0_1px_0_0_rgba(0,0,0,0.03)]' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
        {/* Left: Links (Desktop) */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.href} 
              className="text-[10px] uppercase tracking-[0.25em] font-medium hover:text-brand-gold transition-all duration-300"
            >
              {link.name}
            </Link>
          ))}
          
          {/* Currency Selector */}
          <div className="flex items-center space-x-3 pl-10 relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-3 bg-gray-200" />
            {(['INR', 'USD'] as const).map((curr) => (
              <button
                key={curr}
                onClick={() => setCurrency(curr)}
                className={`text-[9px] uppercase tracking-widest font-bold transition-all duration-300 ${currency === curr ? 'text-brand-gold' : 'text-gray-300 hover:text-brand-black'}`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>

        {/* Center: Logo */}
        <Link to="/" className="flex flex-col items-center group">
          <span className="text-2xl md:text-3xl font-display font-bold tracking-[0.4em] group-hover:tracking-[0.5em] transition-all duration-700 ease-out">
            TANTROX
          </span>
        </Link>

        {/* Right: Icons */}
        <div className="flex items-center space-x-8">
          <button className="text-gray-400 hover:text-brand-gold transition-colors duration-300"><Search size={18} strokeWidth={1.5} /></button>
          <Link to="/account" className="relative text-gray-400 hover:text-brand-gold transition-colors duration-300">
            <Heart size={18} strokeWidth={1.5} />
            {wishlist.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-brand-gold text-white text-[7px] w-3 h-3 rounded-full flex items-center justify-center font-bold">
                {wishlist.length}
              </span>
            )}
          </Link>
          <Link to="/account" className="text-gray-400 hover:text-brand-gold transition-colors duration-300">
            <User size={18} strokeWidth={1.5} />
          </Link>
          <Link to="/cart" className="relative text-gray-400 hover:text-brand-gold transition-colors duration-300">
            <ShoppingBag size={18} strokeWidth={1.5} />
            <span className="absolute -top-1.5 -right-1.5 bg-brand-gold text-white text-[7px] w-3 h-3 rounded-full flex items-center justify-center font-bold">0</span>
          </Link>
          <button 
            className="md:hidden text-gray-400"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-white border-t border-gray-100 p-6 md:hidden"
          >
            <div className="flex flex-col space-y-6 text-center">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.href} 
                  className="text-sm uppercase tracking-widest font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
