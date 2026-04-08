import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { auth, db } from '../lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, onSnapshot, updateDoc, arrayUnion, arrayRemove, getDoc, setDoc } from 'firebase/firestore';
import { UserProfile } from '../types';

interface WishlistContextType {
  wishlist: string[];
  addToWishlist: (productId: string) => Promise<void>;
  removeFromWishlist: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
  loading: boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setUserId(user ? user.uid : null);
      if (!user) {
        setWishlist([]);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    if (!userId) return;

    setLoading(true);
    const docRef = doc(db, 'users', userId);
    
    const unsubscribeSnapshot = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data() as UserProfile;
        setWishlist(data.wishlist || []);
      } else {
        // If profile doesn't exist, we don't create it here to avoid race conditions with Account.tsx
        // But we should handle the case where it might be created later
        setWishlist([]);
      }
      setLoading(false);
    }, (error) => {
      console.error("Wishlist snapshot error:", error);
      setLoading(false);
    });

    return () => unsubscribeSnapshot();
  }, [userId]);

  const addToWishlist = async (productId: string) => {
    if (!userId) return;
    const docRef = doc(db, 'users', userId);
    try {
      // Ensure document exists before updating
      const snap = await getDoc(docRef);
      if (!snap.exists()) {
        await setDoc(docRef, {
          uid: userId,
          email: auth.currentUser?.email || '',
          displayName: auth.currentUser?.displayName || '',
          photoURL: auth.currentUser?.photoURL || '',
          role: 'client',
          wishlist: [productId]
        });
      } else {
        await updateDoc(docRef, {
          wishlist: arrayUnion(productId)
        });
      }
    } catch (error) {
      console.error("Error adding to wishlist:", error);
    }
  };

  const removeFromWishlist = async (productId: string) => {
    if (!userId) return;
    const docRef = doc(db, 'users', userId);
    try {
      await updateDoc(docRef, {
        wishlist: arrayRemove(productId)
      });
    } catch (error) {
      console.error("Error removing from wishlist:", error);
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlist.includes(productId);
  };

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist, loading }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
