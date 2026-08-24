'use client';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import API from './api';
import { products } from './products';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    setCart(API.getCart());
  }, []);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const cartItems = cart.map((ci) => {
    const product = products.find((p) => p.id === ci.id);
    return { ...ci, product };
  }).filter((i) => i.product);

  const cartTotal = cartItems.reduce((s, i) => s + i.product.price * i.qty, 0);

  const addToCart = useCallback((productId, qty = 1, variant = null) => {
    const updated = API.addToCart(productId, qty, variant);
    setCart([...updated]);
    setCartOpen(true);
  }, []);

  const removeFromCart = useCallback((index) => {
    const updated = API.removeFromCart(index);
    setCart([...updated]);
  }, []);

  const updateQty = useCallback((index, qty) => {
    if (qty < 1) { removeFromCart(index); return; }
    const updated = API.updateCartQty(index, qty);
    setCart([...updated]);
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    API.clearCart();
    setCart([]);
  }, []);

  return (
    <CartContext.Provider value={{
      cart, cartItems, cartCount, cartTotal,
      addToCart, updateQty, removeFromCart, clearCart,
      cartOpen, setCartOpen,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
