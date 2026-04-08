import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

import { ALL_PRODUCTS } from '../constants/products';

const ITEMS_PER_PAGE = 4;

export default function Shop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const observer = useRef<IntersectionObserver | null>(null);
  const isFetching = useRef(false);

  const lastProductElementRef = useCallback((node: HTMLDivElement) => {
    if (loading || !hasMore) return;
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore && !isFetching.current) {
        setPage(prevPage => prevPage + 1);
      }
    }, {
      rootMargin: '200px', // Start loading before the user reaches the very bottom
    });
    
    if (node) observer.current.observe(node);
  }, [loading, hasMore]);

  useEffect(() => {
    const fetchProducts = async () => {
      if (isFetching.current) return;
      
      isFetching.current = true;
      setLoading(true);
      setError(null);

      try {
        // Simulate API delay and potential random error for robustness testing
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Uncomment to simulate random error
        // if (Math.random() > 0.8) throw new Error("Failed to connect to the vault.");

        const startIndex = (page - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        const newProducts = ALL_PRODUCTS.slice(startIndex, endIndex);
        
        if (newProducts.length === 0 && page === 1) {
          setHasMore(false);
        } else {
          setProducts(prev => {
            const existingIds = new Set(prev.map(p => p.id));
            const filtered = newProducts.filter(p => !existingIds.has(p.id));
            return [...prev, ...filtered];
          });
          setHasMore(endIndex < ALL_PRODUCTS.length);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "An unexpected error occurred.");
        // Revert page increment on error so user can retry
        setPage(prev => Math.max(1, prev));
      } finally {
        setLoading(false);
        isFetching.current = false;
      }
    };

    fetchProducts();
  }, [page]);

  const handleRetry = () => {
    setError(null);
    setPage(prev => prev); // Trigger useEffect
  };

  return (
    <main className="pt-40 pb-24 px-8 bg-brand-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tighter">The Collection</h1>
            <p className="text-[9px] uppercase tracking-[0.6em] text-brand-gold font-bold opacity-60">Curated Excellence</p>
            <div className="w-12 h-px bg-brand-gold/20 mx-auto" />
          </motion.div>
        </header>

        {products.length === 0 && !loading && !error && (
          <div className="py-24 text-center">
            <p className="text-[10px] uppercase tracking-[0.4em] text-gray-400 font-bold">No architectural pieces found in this drop.</p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-20">
          <AnimatePresence mode="popLayout">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: (index % ITEMS_PER_PAGE) * 0.1, ease: [0.16, 1, 0.3, 1] }}
                ref={products.length === index + 1 ? lastProductElementRef : null}
                className="minimal-card p-2"
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="mt-24 flex flex-col items-center gap-6">
            <div className="w-6 h-6 border border-brand-gold/20 border-t-brand-gold rounded-full animate-spin" />
            <p className="text-[9px] uppercase tracking-[0.4em] text-brand-gold font-bold opacity-60">Materializing...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="mt-24 text-center space-y-6">
            <p className="text-[10px] uppercase tracking-[0.4em] text-red-500 font-bold">{error}</p>
            <button 
              onClick={handleRetry}
              className="px-12 py-5 bg-brand-black text-white text-[9px] uppercase tracking-[0.4em] font-bold hover:bg-brand-gold transition-all duration-500"
            >
              Retry Connection
            </button>
          </div>
        )}

        {/* End of Collection */}
        {!hasMore && products.length > 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-32 text-center"
          >
            <div className="w-16 h-px bg-brand-gold/10 mx-auto mb-8" />
            <p className="text-[9px] uppercase tracking-[0.4em] text-gray-400 font-bold">The collection is complete for now.</p>
            <p className="text-[7px] uppercase tracking-[0.3em] text-gray-300 mt-3">Check back for future drops.</p>
          </motion.div>
        )}

        {/* Manual Load Fallback (Accessibility & Robustness) */}
        {!loading && !error && hasMore && products.length > 0 && (
          <div className="mt-24 flex justify-center lg:hidden">
            <button 
              onClick={() => setPage(p => p + 1)}
              className="text-[9px] uppercase tracking-[0.4em] font-bold border-b border-brand-black/10 pb-2 hover:text-brand-gold hover:border-brand-gold transition-all duration-500"
            >
              Load More Pieces
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
