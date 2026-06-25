import { createContext, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { useToast } from './ToastContext.jsx';

const CartContext = createContext(null);

function toCartItem(product, quantity = 1) {
  return {
    id: product.id,
    title: product.title,
    price: product.price,
    thumbnail: product.thumbnail,
    stock: product.stock || 99,
    quantity,
  };
}

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('commercehub-cart', []);
  const { showToast } = useToast();

  const addToCart = (product, quantity = 1) => {
    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, item.stock || 99) }
            : item,
        );
      }

      return [...currentItems, toCartItem(product, quantity)];
    });

    showToast({
      title: 'Added to cart',
      message: `${product.title} is ready for checkout.`,
    });
  };

  const removeFromCart = (id) => {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id));
    showToast({
      title: 'Removed from cart',
      message: 'The item has been removed from your cart.',
      type: 'info',
    });
  };

  const updateQuantity = (id, quantity) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, Math.min(Number(quantity), item.stock)) } : item,
      ),
    );
  };

  const clearCart = () => setItems([]);

  const summary = useMemo(() => {
    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
    const shipping = subtotal > 75 || subtotal === 0 ? 0 : 7.99;
    const tax = subtotal * 0.08;

    return {
      subtotal,
      shipping,
      tax,
      total: subtotal + shipping + tax,
      count: items.reduce((total, item) => total + item.quantity, 0),
    };
  }, [items]);

  const value = {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    summary,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }

  return context;
}
