import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useCurrency } from '../context/CurrencyContext';
import { useWishlist } from '../context/WishlistContext';
import { Heart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { formatPrice } = useCurrency();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();

  const isWishlisted = isInWishlist(product.id);

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product.id);
    }
  };

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="group"
    >
      <Link to={`/product/${product.id}`}>
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-50 mb-6">
          <img 
            src={product.images[0]} 
            alt={product.name} 
            className="w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-105 group-hover:brightness-95"
            referrerPolicy="no-referrer"
          />
          {product.isLimited && (
            <span className="absolute top-6 left-6 bg-brand-gold/90 backdrop-blur-md text-white text-[8px] uppercase tracking-[0.3em] px-4 py-1.5 font-bold">
              Limited
            </span>
          )}
          
          {/* Wishlist Button */}
          <button 
            onClick={toggleWishlist}
            className="absolute top-6 right-6 z-10 p-2.5 rounded-full bg-white/40 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-500 hover:bg-white/80"
          >
            <Heart 
              size={14} 
              strokeWidth={1.5}
              className={`transition-colors duration-500 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-brand-black'}`} 
            />
          </button>

          <div className="absolute inset-0 border border-brand-gold/0 group-hover:border-brand-gold/10 transition-all duration-700" />
          
          {/* Quick Add Overlay */}
          <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-out">
            <button className="w-full bg-brand-black/90 backdrop-blur-md text-white py-4 text-[8px] uppercase tracking-[0.4em] font-bold hover:bg-brand-gold transition-all duration-500">
              Quick Selection
            </button>
          </div>
        </div>
        
        <div className="space-y-2 px-1">
          <div className="flex justify-between items-baseline">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-black/80 group-hover:text-brand-gold transition-colors duration-500">{product.name}</h3>
            <p className="text-xs font-serif font-bold text-brand-gold/80">{formatPrice(product.price)}</p>
          </div>
          <p className="text-[9px] text-gray-400 uppercase tracking-[0.3em] font-medium">{product.category}</p>
        </div>
      </Link>
    </motion.div>
  );
}
