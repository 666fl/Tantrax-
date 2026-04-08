import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { auth, db } from '../lib/firebase';
import { onAuthStateChanged, signOut, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { UserProfile, Order, Product } from '../types';
import { ALL_PRODUCTS } from '../constants/products';
import { LogOut, User as UserIcon, ShoppingBag, Heart, Settings, ChevronRight, Package, Clock, CheckCircle, X } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import { useWishlist } from '../context/WishlistContext';
import { Link } from 'react-router-dom';

const MOCK_ORDERS: Order[] = [
  {
    id: 'TX-9921',
    userId: '1',
    items: [
      { name: 'Obsidian Silk Blazer', price: 45000, quantity: 1 }
    ],
    total: 45000,
    status: 'delivered',
    createdAt: new Date('2026-03-15')
  },
  {
    id: 'TX-8842',
    userId: '1',
    items: [
      { name: 'Gold-Threaded Chelsea Boots', price: 32000, quantity: 1 }
    ],
    total: 32000,
    status: 'shipped',
    createdAt: new Date('2026-04-02')
  }
];

export default function Account() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('profile');
  const { formatPrice } = useCurrency();
  const { wishlist, removeFromWishlist } = useWishlist();

  const wishlistProducts = ALL_PRODUCTS.filter(p => wishlist.includes(p.id));

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        const docRef = doc(db, 'users', u.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProfile(docSnap.data() as UserProfile);
        } else {
          const newProfile: UserProfile = {
            uid: u.uid,
            email: u.email || '',
            displayName: u.displayName || '',
            photoURL: u.photoURL || '',
            role: 'client',
            wishlist: []
          };
          await setDoc(docRef, newProfile);
          setProfile(newProfile);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleLogout = () => signOut(auth);

  if (loading) return <div className="pt-32 text-center uppercase tracking-widest text-xs">Loading VIP Profile...</div>;

  if (!user) {
    return (
      <main className="pt-32 pb-24 px-6 bg-brand-white min-h-screen flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full text-center space-y-12"
        >
          <div className="space-y-4">
            <span className="text-4xl text-brand-gold/40 font-serif italic">✦</span>
            <h1 className="text-5xl font-display font-bold">Heritage Access</h1>
            <div className="w-12 h-px bg-brand-gold/30 mx-auto" />
          </div>
          <p className="text-gray-500 text-sm uppercase tracking-[0.3em] leading-relaxed font-light">
            Enter the private archive of TANTROX. Access heritage drops, track your legacy, and manage your private collection.
          </p>
          <button 
            onClick={handleLogin}
            className="w-full bg-brand-black text-white py-5 text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-brand-gold transition-all"
          >
            Authenticate with Google
          </button>
        </motion.div>
      </main>
    );
  }

  const tabs = [
    { id: 'profile', icon: UserIcon, label: 'Heritage Profile' },
    { id: 'orders', icon: ShoppingBag, label: 'Legacy History' },
    { id: 'wishlist', icon: Heart, label: 'Private Collection' },
    { id: 'settings', icon: Settings, label: 'Preferences' },
    ...(profile?.role === 'admin' ? [{ id: 'admin', icon: Settings, label: 'Architect Panel' }] : []),
  ];

  return (
    <main className="pt-32 pb-24 px-6 bg-brand-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8 border-b border-gray-100 pb-12">
          <div className="flex items-center gap-8">
            <div className="w-24 h-24 rounded-full overflow-hidden border border-brand-gold p-1.5 bg-white">
              <img src={user.photoURL || ''} alt="" className="w-full h-full rounded-full object-cover grayscale" />
            </div>
            <div className="space-y-2">
              <h1 className="text-4xl font-display font-bold">{user.displayName}</h1>
              <div className="flex items-center gap-3">
                <span className="text-[8px] uppercase tracking-[0.4em] font-bold text-brand-gold">{profile?.role} Member</span>
                <span className="text-brand-gold/30">◈</span>
                <span className="text-[8px] uppercase tracking-[0.4em] text-gray-400">Est. 2026</span>
              </div>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] font-bold text-gray-400 hover:text-brand-black transition-all group"
          >
            <LogOut size={14} className="group-hover:translate-x-1 transition-transform" />
            Relinquish Session
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Sidebar */}
          <div className="lg:col-span-3 space-y-3">
            {tabs.map((tab) => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center justify-between px-8 py-5 text-[10px] uppercase tracking-[0.3em] font-bold transition-all border ${
                  activeTab === tab.id 
                    ? tab.id === 'admin' 
                      ? 'bg-brand-black text-brand-gold border-brand-gold' 
                      : 'bg-brand-black text-white border-brand-black' 
                    : 'hover:border-brand-gold border-transparent'
                }`}
              >
                <div className="flex items-center gap-4">
                  {tab.id === 'admin' ? <span className="text-lg">✦</span> : <tab.icon size={14} />}
                  {tab.label}
                </div>
                {activeTab === tab.id && <ChevronRight size={12} />}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              {activeTab === 'profile' && (
                <motion.div 
                  key="profile"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-12"
                >
                  <section className="bg-white p-12 border border-gray-100 space-y-12">
                    <div className="flex items-center gap-4">
                      <h2 className="text-2xl font-display font-bold">Identity Details</h2>
                      <div className="flex-1 h-px bg-gray-100" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <div className="space-y-2">
                        <label className="text-[8px] uppercase tracking-[0.4em] text-gray-400 font-bold block">Legal Name</label>
                        <p className="text-sm font-medium tracking-wide">{user.displayName}</p>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[8px] uppercase tracking-[0.4em] text-gray-400 font-bold block">Digital Address</label>
                        <p className="text-sm font-medium tracking-wide">{user.email}</p>
                      </div>
                    </div>
                  </section>
                </motion.div>
              )}

              {activeTab === 'orders' && (
                <motion.div 
                  key="orders"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-12"
                >
                  <h2 className="text-3xl font-display font-bold">Legacy History</h2>
                  <div className="space-y-6">
                    {MOCK_ORDERS.map((order) => (
                      <div key={order.id} className="bg-white border border-gray-100 p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 hover:border-brand-gold transition-all group">
                        <div className="flex items-center gap-8">
                          <div className="w-16 h-16 bg-gray-50 flex items-center justify-center text-brand-gold border border-gray-100 group-hover:border-brand-gold transition-all">
                            <Package size={24} strokeWidth={1} />
                          </div>
                          <div className="space-y-1">
                            <p className="text-[10px] uppercase tracking-[0.3em] font-bold">{order.id}</p>
                            <p className="text-[8px] text-gray-400 uppercase tracking-[0.4em] font-medium">{order.createdAt.toLocaleDateString()}</p>
                          </div>
                        </div>
                        
                        <div className="flex flex-col md:items-center gap-2">
                          <div className="flex items-center gap-3">
                            {order.status === 'delivered' ? <CheckCircle size={14} className="text-brand-gold" /> : <Clock size={14} className="text-brand-gold" />}
                            <span className="text-[10px] uppercase tracking-[0.3em] font-bold">{order.status}</span>
                          </div>
                          <p className="text-[8px] text-gray-400 uppercase tracking-[0.4em] font-medium">{order.items.length} Artifact(s)</p>
                        </div>

                        <div className="flex items-center gap-12 w-full md:w-auto justify-between md:justify-end">
                          <p className="text-lg font-display font-bold">{formatPrice(order.total)}</p>
                          <button className="text-[10px] uppercase tracking-[0.4em] font-bold border border-brand-black px-8 py-3 hover:bg-brand-black hover:text-white transition-all">
                            Archive Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'wishlist' && (
                <motion.div 
                  key="wishlist"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-12"
                >
                  <h2 className="text-3xl font-display font-bold">Private Collection</h2>
                  {wishlistProducts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      {wishlistProducts.map((product) => (
                        <div key={product.id} className="group relative bg-white border border-gray-100 p-6">
                          <div className="aspect-[3/4] overflow-hidden mb-6 bg-gray-50 border border-gray-50">
                            <img 
                              src={product.images[0]} 
                              alt={product.name} 
                              className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div className="flex justify-between items-start mb-6">
                            <div className="space-y-1">
                              <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold">{product.name}</h3>
                              <p className="text-[8px] text-gray-400 uppercase tracking-[0.4em] font-medium">{product.category}</p>
                            </div>
                            <p className="text-sm font-display font-bold">{formatPrice(product.price)}</p>
                          </div>
                          <div className="flex gap-3">
                            <Link 
                              to={`/product/${product.id}`}
                              className="flex-1 text-center bg-brand-black text-white py-3 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-brand-gold transition-all"
                            >
                              Examine
                            </Link>
                            <button 
                              onClick={() => removeFromWishlist(product.id)}
                              className="p-3 border border-gray-100 hover:border-brand-gold hover:text-brand-gold transition-all"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-white border border-gray-100 p-24 text-center space-y-8">
                      <span className="text-4xl text-brand-gold/20 font-serif italic">✦</span>
                      <p className="text-[10px] uppercase tracking-[0.4em] text-gray-400 font-bold">Your private collection is empty.</p>
                      <Link to="/shop" className="inline-block text-[10px] uppercase tracking-[0.4em] font-bold border-b border-brand-black pb-1 hover:text-brand-gold hover:border-brand-gold transition-all">Begin Curation</Link>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === 'admin' && (
                <motion.div 
                  key="admin"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-12"
                >
                  <div className="bg-brand-black text-brand-gold p-12 border border-brand-gold/30 space-y-12 relative overflow-hidden">
                    {/* Decorative Glyphs */}
                    <div className="absolute top-8 right-8 flex gap-4 text-brand-gold/20 font-serif text-2xl">
                      <span>✦</span>
                      <span>◈</span>
                      <span>◻</span>
                      <span>○</span>
                    </div>

                    <div className="space-y-4">
                      <h2 className="text-4xl font-display font-bold text-white">Architect Dashboard</h2>
                      <p className="text-[10px] uppercase tracking-[0.5em] font-bold">Control the Heritage Archive</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      <div className="border border-brand-gold/20 p-8 space-y-4 hover:bg-brand-gold/5 transition-all cursor-pointer">
                        <span className="text-[8px] uppercase tracking-[0.4em] text-brand-gold/60 font-bold">Total Legacy</span>
                        <p className="text-3xl font-display font-bold text-white">₹ 12,45,000</p>
                      </div>
                      <div className="border border-brand-gold/20 p-8 space-y-4 hover:bg-brand-gold/5 transition-all cursor-pointer">
                        <span className="text-[8px] uppercase tracking-[0.4em] text-brand-gold/60 font-bold">Active Curation</span>
                        <p className="text-3xl font-display font-bold text-white">142 Orders</p>
                      </div>
                      <div className="border border-brand-gold/20 p-8 space-y-4 hover:bg-brand-gold/5 transition-all cursor-pointer">
                        <span className="text-[8px] uppercase tracking-[0.4em] text-brand-gold/60 font-bold">Archive Pieces</span>
                        <p className="text-3xl font-display font-bold text-white">24 Products</p>
                      </div>
                    </div>

                    <div className="pt-12 border-t border-brand-gold/10">
                      <p className="text-[10px] uppercase tracking-[0.4em] text-brand-gold/40 font-bold text-center italic">
                        "The Architect shapes the legacy of the street."
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'settings' && (
                <motion.div 
                  key="settings"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-12"
                >
                  <h2 className="text-3xl font-display font-bold">Preferences</h2>
                  <div className="bg-white border border-gray-100 p-24 text-center space-y-8">
                    <Settings size={32} strokeWidth={1} className="mx-auto text-gray-200" />
                    <p className="text-[10px] uppercase tracking-[0.4em] text-gray-400 font-bold">Security and preference settings are being refined.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  );
}
