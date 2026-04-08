import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, Star, Shield, Truck, RefreshCw, Sparkles, Send, X, Heart, Instagram, Twitter, Facebook, Link as LinkIcon, Share2 } from 'lucide-react';
import { Product } from '../types';
import { getStylistAdvice } from '../lib/gemini';
import { useCurrency } from '../context/CurrencyContext';
import { useWishlist } from '../context/WishlistContext';
import { ALL_PRODUCTS } from '../constants/products';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = ALL_PRODUCTS.find(p => p.id === id) || ALL_PRODUCTS[0];
  const { currency, formatPrice, convertPrice } = useCurrency();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  
  const [selectedSize, setSelectedSize] = useState('');
  const [activeImage, setActiveImage] = useState(0);
  const [isStylistOpen, setIsStylistOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [stylistPrompt, setStylistPrompt] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([]);
  const [isStyling, setIsStyling] = useState(false);
  const [copied, setCopied] = useState(false);

  const chatEndRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isStyling]);

  const isWishlisted = isInWishlist(product.id);

  const toggleWishlist = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  const shareOnSocial = (platform: string) => {
    const url = window.location.href;
    const text = `Check out the ${product.name} from TANTRAX. Architectural precision meets Indian soul.`;
    
    let shareUrl = '';
    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case 'instagram':
        // Instagram doesn't have a direct share URL for web, usually we just copy link or open app
        alert("Copying link for Instagram sharing...");
        handleCopyLink();
        return;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleStylistSubmit = async (e?: React.FormEvent, customPrompt?: string) => {
    if (e) e.preventDefault();
    const prompt = customPrompt || stylistPrompt;
    if (!prompt.trim()) return;
    
    const userMsg = { role: 'user' as const, text: prompt };
    setMessages(prev => [...prev, userMsg]);
    setStylistPrompt('');
    setIsStyling(true);

    const advice = await getStylistAdvice(prompt, product, messages);
    
    if (advice) {
      setMessages(prev => [...prev, { role: 'model', text: advice }]);
    }
    setIsStyling(false);
  };

  const suggestedQuestions = [
    "How do I style this for an evening event?",
    "Is the fit truly oversized?",
    "What footwear pairs best with this?",
    "Tell me about the heritage elements."
  ];

  const handlePayment = () => {
    const convertedAmount = convertPrice(product.price);
    const options = {
      key: "rzp_test_YOUR_KEY_HERE", // Replace with your actual key
      amount: convertedAmount * 100,
      currency: currency,
      name: "TANTRAX",
      description: `Purchase: ${product.name}`,
      image: "https://picsum.photos/seed/tantrax/200/200",
      handler: function(response: any) {
        alert("Payment Successful! ID: " + response.razorpay_payment_id);
      },
      prefill: {
        name: "Client",
        email: "client@example.com",
        contact: "9999999999"
      },
      theme: {
        color: "#0A0A0A"
      }
    };
    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  };

  return (
    <main className="pt-32 bg-brand-white min-h-screen">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          
          {/* Left: Images */}
          <div className="lg:col-span-7 space-y-8">
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-50">
              <motion.img 
                key={activeImage}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                src={product.images[activeImage]} 
                alt={product.name} 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-between px-6 opacity-0 hover:opacity-100 transition-opacity duration-500">
                <button onClick={() => setActiveImage(prev => (prev > 0 ? prev - 1 : product.images.length - 1))} className="bg-white/40 backdrop-blur-md p-3 rounded-full hover:bg-white/80 transition-all"><ChevronLeft size={18} strokeWidth={1.5} /></button>
                <button onClick={() => setActiveImage(prev => (prev < product.images.length - 1 ? prev + 1 : 0))} className="bg-white/40 backdrop-blur-md p-3 rounded-full hover:bg-white/80 transition-all"><ChevronRight size={18} strokeWidth={1.5} /></button>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-6">
              {product.images.map((img, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-[3/4] overflow-hidden border transition-all duration-500 ${activeImage === idx ? 'border-brand-gold' : 'border-transparent opacity-40 hover:opacity-100'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Info */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-[9px] uppercase tracking-[0.5em] text-brand-gold font-bold opacity-60">Limited Drop</span>
                <div className="flex items-center space-x-1 text-brand-gold/40">
                  {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                </div>
              </div>
              <h1 className="text-5xl md:text-6xl font-display font-bold tracking-tight leading-tight">{product.name}</h1>
              <p className="text-3xl font-serif font-bold text-brand-gold/80">{formatPrice(product.price)}</p>
            </div>

            <p className="text-gray-400 leading-relaxed font-light text-sm max-w-md">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-gray-400">Select Size</span>
                <button 
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="text-[9px] uppercase tracking-[0.4em] text-brand-gold border-b border-brand-gold/20 hover:border-brand-gold transition-all duration-500"
                >
                  Size Guide
                </button>
              </div>
              <div className="grid grid-cols-5 gap-3">
                {product.sizes?.map(size => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-4 text-[10px] border transition-all duration-500 font-bold tracking-widest ${selectedSize === size ? 'bg-brand-black text-white border-brand-black shadow-xl shadow-brand-black/10' : 'border-gray-100 text-gray-400 hover:border-brand-gold hover:text-brand-gold'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-6">
              <div className="flex gap-4">
                <button 
                  onClick={handlePayment}
                  className="flex-1 bg-brand-black text-white py-6 text-[9px] uppercase tracking-[0.4em] font-bold hover:bg-brand-gold transition-all duration-700 shadow-2xl shadow-brand-black/10"
                >
                  Purchase Now
                </button>
                <button 
                  onClick={toggleWishlist}
                  className={`px-8 border transition-all duration-500 flex items-center justify-center ${isWishlisted ? 'border-red-500/20 text-red-500 bg-red-50/50' : 'border-gray-100 hover:border-brand-black'}`}
                >
                  <Heart size={18} strokeWidth={1.5} className={isWishlisted ? 'fill-current' : ''} />
                </button>
              </div>
              <button 
                onClick={() => setIsStylistOpen(true)}
                className="w-full border border-gray-100 py-6 text-[9px] uppercase tracking-[0.4em] font-bold hover:bg-brand-black hover:text-white transition-all duration-700 flex items-center justify-center gap-3"
              >
                <Sparkles size={14} strokeWidth={1.5} className="text-brand-gold" />
                Consult The Architect
              </button>
            </div>

            {/* Logistics & Heritage */}
            <div className="pt-12 border-t border-gray-100 space-y-8">
              <div className="space-y-6">
                <h4 className="text-[9px] uppercase tracking-[0.6em] font-bold text-brand-gold/60">Logistics & Heritage</h4>
                <div className="space-y-6">
                  <div className="flex items-start gap-6">
                    <div className="w-px h-8 bg-brand-gold/20 shrink-0" />
                    <p className="text-[11px] text-gray-400 leading-relaxed uppercase tracking-widest">
                      <span className="font-bold text-brand-black">Kolkata:</span> Same day delivery for orders placed before 2 PM.
                    </p>
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="w-px h-8 bg-brand-gold/20 shrink-0" />
                    <p className="text-[11px] text-gray-400 leading-relaxed uppercase tracking-widest">
                      <span className="font-bold text-brand-black">Pan India:</span> Express shipping within 2-4 business days.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Sharing */}
            <div className="pt-12 border-t border-gray-100 space-y-6">
              <div className="flex items-center gap-3 text-gray-300">
                <Share2 size={12} strokeWidth={1.5} />
                <span className="text-[9px] uppercase tracking-[0.4em] font-bold">Share Piece</span>
              </div>
              <div className="flex gap-4">
                {['instagram', 'twitter', 'facebook'].map((platform) => (
                  <button 
                    key={platform}
                    onClick={() => shareOnSocial(platform)}
                    className="p-4 border border-gray-50 hover:border-brand-gold hover:text-brand-gold transition-all duration-500 text-gray-300"
                  >
                    {platform === 'instagram' && <Instagram size={16} strokeWidth={1.5} />}
                    {platform === 'twitter' && <Twitter size={16} strokeWidth={1.5} />}
                    {platform === 'facebook' && <Facebook size={16} strokeWidth={1.5} />}
                  </button>
                ))}
                <button 
                  onClick={handleCopyLink}
                  className="p-4 border border-gray-50 hover:border-brand-gold hover:text-brand-gold transition-all duration-500 text-gray-300 relative"
                >
                  <LinkIcon size={16} strokeWidth={1.5} />
                  <AnimatePresence>
                    {copied && (
                      <motion.span 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="absolute -top-10 left-1/2 -translate-x-1/2 text-[7px] uppercase tracking-[0.3em] bg-brand-black text-white px-3 py-1.5 whitespace-nowrap"
                      >
                        Copied
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {isSizeGuideOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSizeGuideOpen(false)}
              className="fixed inset-0 bg-black/60 z-[80] backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white z-[90] p-8 md:p-12 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center mb-12">
                <div>
                  <h2 className="text-3xl font-display font-bold mb-2">Architectural Sizing</h2>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400">Precision Measurements in Inches</p>
                </div>
                <button 
                  onClick={() => setIsSizeGuideOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-12">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-100">
                      <th className="py-4 text-[10px] uppercase tracking-widest font-bold text-gray-400">Size</th>
                      <th className="py-4 text-[10px] uppercase tracking-widest font-bold text-gray-400">Chest</th>
                      <th className="py-4 text-[10px] uppercase tracking-widest font-bold text-gray-400">Length</th>
                      <th className="py-4 text-[10px] uppercase tracking-widest font-bold text-gray-400">Shoulder</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs uppercase tracking-widest">
                    <tr className="border-b border-gray-50">
                      <td className="py-6 font-bold">Small</td>
                      <td className="py-6 text-gray-600">42"</td>
                      <td className="py-6 text-gray-600">27"</td>
                      <td className="py-6 text-gray-600">18.5"</td>
                    </tr>
                    <tr className="border-b border-gray-50">
                      <td className="py-6 font-bold">Medium</td>
                      <td className="py-6 text-gray-600">44"</td>
                      <td className="py-6 text-gray-600">28"</td>
                      <td className="py-6 text-gray-600">19.5"</td>
                    </tr>
                    <tr className="border-b border-gray-50">
                      <td className="py-6 font-bold">Large</td>
                      <td className="py-6 text-gray-600">46"</td>
                      <td className="py-6 text-gray-600">29"</td>
                      <td className="py-6 text-gray-600">20.5"</td>
                    </tr>
                    <tr className="border-b border-gray-50">
                      <td className="py-6 font-bold">X-Large</td>
                      <td className="py-6 text-gray-600">48"</td>
                      <td className="py-6 text-gray-600">30"</td>
                      <td className="py-6 text-gray-600">21.5"</td>
                    </tr>
                  </tbody>
                </table>

                <div className="bg-gray-50 p-8 space-y-4">
                  <h4 className="text-[10px] uppercase tracking-widest font-bold">The Tantrax Fit</h4>
                  <p className="text-xs leading-relaxed text-gray-600 font-light">
                    Our pieces are designed with an <span className="font-bold text-brand-black">architectural oversized fit</span>. We recommend taking your true size for the intended silhouette, or sizing down for a more structured, classic look.
                  </p>
                  <div className="pt-4 flex items-center gap-4">
                    <div className="w-8 h-px bg-brand-saffron" />
                    <button 
                      onClick={() => {
                        setIsSizeGuideOpen(false);
                        setIsStylistOpen(true);
                      }}
                      className="text-[10px] uppercase tracking-widest font-bold hover:text-brand-saffron transition-colors"
                    >
                      Consult AI Stylist for Fit Advice
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* AI Stylist Drawer */}
      <AnimatePresence>
        {isStylistOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsStylistOpen(false)}
              className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-brand-white z-[70] shadow-2xl p-8 flex flex-col"
            >
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-2xl font-display font-bold">The Architect</h2>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-brand-saffron font-bold">Tantrax AI Stylist</p>
                </div>
                <button onClick={() => setIsStylistOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-6 mb-8 pr-2 custom-scrollbar">
                <div className="bg-gray-50 p-6 rounded-2xl text-sm italic border border-gray-100">
                  "Greetings. I am The Architect. How can I assist you in defining your power projection today?"
                </div>
                
                {messages.map((msg, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-brand-saffron text-white rounded-tr-none' 
                        : 'bg-brand-black text-white rounded-tl-none'
                    }`}>
                      {msg.text}
                    </div>
                  </motion.div>
                ))}

                {isStyling && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 p-4 rounded-2xl rounded-tl-none">
                      <motion.div 
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="flex gap-1"
                      >
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                      </motion.div>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Suggested Questions */}
              {messages.length === 0 && !isStyling && (
                <div className="mb-6 space-y-2">
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-3">Suggested Inquiries</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestedQuestions.map((q, idx) => (
                      <button 
                        key={idx}
                        onClick={() => handleStylistSubmit(undefined, q)}
                        className="text-[10px] uppercase tracking-widest border border-gray-200 px-3 py-2 rounded-full hover:border-brand-saffron hover:text-brand-saffron transition-all text-left"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <form onSubmit={handleStylistSubmit} className="relative">
                <input 
                  type="text" 
                  value={stylistPrompt}
                  onChange={(e) => setStylistPrompt(e.target.value)}
                  placeholder="Ask about fit, styling, or heritage..."
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 pr-14 text-sm focus:border-brand-saffron focus:bg-white outline-none transition-all"
                />
                <button 
                  type="submit"
                  disabled={isStyling || !stylistPrompt.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-brand-black text-white p-3 rounded-xl hover:bg-brand-saffron disabled:opacity-50 disabled:hover:bg-brand-black transition-all"
                >
                  <Send size={16} />
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
