import { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { useCart } from './CartContext.jsx';
import { useToast } from './ToastContext.jsx';

const WishlistContext = createContext(null);

function toWishlistItem(product) {
  return {
    id: product.id,
    title: product.title,
    price: product.price,
    thumbnail: product.thumbnail,
    rating: product.rating,
    stock: product.stock || 99,
  };
}

export function WishlistProvider({ children }) {
  const [items, setItems] = useLocalStorage('commercehub-wishlist', []);
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const isWishlisted = (id) => items.some((item) => item.id === id);

  const addToWishlist = (product) => {
    if (isWishlisted(product.id)) {
      return;
    }

    setItems((currentItems) => [...currentItems, toWishlistItem(product)]);
    showToast({
      title: 'Saved for later',
      message: `${product.title} was added to your wishlist.`,
    });
  };

  const removeFromWishlist = (id) => {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id));
    showToast({
      title: 'Wishlist updated',
      message: 'The item was removed from your wishlist.',
      type: 'info',
    });
  };

  const toggleWishlist = (product) => {
    if (isWishlisted(product.id)) {
      removeFromWishlist(product.id);
      return;
    }

    addToWishlist(product);
  };

  const moveToCart = (item) => {
    addToCart(item, 1);
    removeFromWishlist(item.id);
  };

  const value = {
    items,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isWishlisted,
    moveToCart,
  };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error('useWishlist must be used within WishlistProvider');
  }

  return context;
}
