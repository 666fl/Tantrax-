import { Product } from '../types';

export const ALL_PRODUCTS: Product[] = [
  { 
    id: '1', 
    name: 'Handwoven Tant Silk Tee', 
    description: 'A masterpiece of architectural precision, crafted from hand-loomed Tant silk. Featuring refined seam details and a minimalist TANTROX signature in gold thread.', 
    price: 18500, 
    category: 'Tant Heritage', 
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1556821921-256f197303a7?auto=format&fit=crop&q=80&w=1000'
    ], 
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 15, 
    isLimited: true, 
    createdAt: new Date() 
  },
  { 
    id: '2', 
    name: 'Draped Linen Heritage Kurta', 
    description: 'A fusion of traditional Draped silhouettes and modern luxury. Crafted from premium hand-spun linen with delicate gold Zardosi accents.', 
    price: 35000, 
    category: 'Kurtas', 
    images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=1000'], 
    stock: 5, 
    isLimited: true,
    createdAt: new Date() 
  },
  { 
    id: '3', 
    name: 'Handwoven Tant Utility Jacket', 
    description: 'Architectural outerwear crafted from hand-dyed Indigo Tant weave. Features structured utility pockets and refined gold hardware.', 
    price: 52000, 
    category: 'Outerwear', 
    images: ['https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=1000'], 
    stock: 8, 
    createdAt: new Date() 
  },
  { 
    id: '4', 
    name: 'Tant Weave Editorial Scarf', 
    description: 'Breathable Tant weave featuring a heritage-inspired motif, celebrating the collision of tradition and modern street elegance.', 
    price: 8500, 
    category: 'Accessories', 
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=1000'], 
    stock: 25, 
    createdAt: new Date() 
  },
  { 
    id: '5', 
    name: 'Gold-Threaded Heritage Slides', 
    description: 'Luxury slides featuring hand-woven gold thread details and a structured architectural sole.', 
    price: 22000, 
    category: 'Footwear', 
    images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=1000'], 
    stock: 10, 
    createdAt: new Date() 
  },
  { 
    id: '6', 
    name: 'Heritage Beaded Mala', 
    description: 'Hand-strung heritage beads with a 24k gold-plated TANTROX architectural pendant.', 
    price: 12500, 
    category: 'Accessories', 
    images: ['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1000'], 
    stock: 30, 
    createdAt: new Date() 
  },
  { 
    id: '7', 
    name: 'Zardosi Embroidered Cap', 
    description: 'Premium heritage cap with intricate gold Zardosi embroidery on fine silk.', 
    price: 7500, 
    category: 'Accessories', 
    images: ['https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=1000'], 
    stock: 50, 
    createdAt: new Date() 
  },
  { 
    id: '8', 
    name: 'Sandalwood Infused Tant Wrap', 
    description: 'A unique heritage piece infused with a subtle sandalwood scent, celebrating the sensory experience of Bengal.', 
    price: 15000, 
    category: 'Tant Heritage', 
    images: ['https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1000'], 
    stock: 12, 
    createdAt: new Date() 
  },
  { 
    id: '9', 
    name: 'Ink Black Heritage Vest', 
    description: 'Structured utility vest in ink black with heritage weave compartments and gold hardware.', 
    price: 28500, 
    category: 'Outerwear', 
    images: ['https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=1000'], 
    stock: 7, 
    createdAt: new Date() 
  },
  { 
    id: '10', 
    name: 'Hand-Dyed Heritage Tee', 
    description: 'Artfully hand-dyed tee celebrating the organic beauty of traditional Indian pigments.', 
    price: 9500, 
    category: 'Tant Heritage', 
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=1000'], 
    stock: 40, 
    createdAt: new Date() 
  },
  { 
    id: '11', 
    name: 'Varanasi Silk Heritage Scarf', 
    description: 'Hand-loomed silk scarf from Varanasi with a modern geometric TANTROX heritage print.', 
    price: 14500, 
    category: 'Accessories', 
    images: ['https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&q=80&w=1000'], 
    stock: 20, 
    createdAt: new Date() 
  },
  { 
    id: '12', 
    name: 'Architectural Heritage Slides', 
    description: 'Minimalist leather slides with a structured architectural sole and gold TANTROX branding.', 
    price: 18000, 
    category: 'Footwear', 
    images: ['https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&q=80&w=1000'], 
    stock: 15, 
    createdAt: new Date() 
  },
];
