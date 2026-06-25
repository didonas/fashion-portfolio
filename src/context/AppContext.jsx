import { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [user, setUser] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [notification, setNotification] = useState(null);

  const showNotification = useCallback((message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  }, []);

  const addToCart = useCallback((product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showNotification(`${product.name} added to cart`);
  }, [showNotification]);

  const removeFromCart = useCallback((productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
    showNotification('Item removed from cart', 'info');
  }, [showNotification]);

  const updateQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  }, [removeFromCart]);

  const toggleWishlist = useCallback((product) => {
    setWishlist(prev => {
      const isInWishlist = prev.some(item => item.id === product.id);
      if (isInWishlist) {
        showNotification('Removed from wishlist', 'info');
        return prev.filter(item => item.id !== product.id);
      }
      showNotification('Added to wishlist ♥');
      return [...prev, product];
    });
  }, [showNotification]);

  const isInWishlist = useCallback((productId) => {
    return wishlist.some(item => item.id === productId);
  }, [wishlist]);

  const isInCart = useCallback((productId) => {
    return cart.some(item => item.id === productId);
  }, [cart]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Mock Google login
  const loginWithGoogle = useCallback(() => {
    const mockUser = {
      name: 'Priya Sharma',
      email: 'priya.sharma@gmail.com',
      avatar: 'https://ui-avatars.com/api/?name=Priya+Sharma&background=c6a84b&color=0A0806&size=100',
    };
    setUser(mockUser);
    setIsLoginOpen(false);
    showNotification(`Welcome back, ${mockUser.name}!`);
  }, [showNotification]);

  const logout = useCallback(() => {
    setUser(null);
    showNotification('Logged out successfully', 'info');
  }, [showNotification]);

  return (
    <AppContext.Provider value={{
      cart, wishlist, user,
      isCartOpen, setIsCartOpen,
      isLoginOpen, setIsLoginOpen,
      notification,
      addToCart, removeFromCart, updateQuantity,
      toggleWishlist, isInWishlist, isInCart,
      cartTotal, cartCount,
      loginWithGoogle, logout,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
};
