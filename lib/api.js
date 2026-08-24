// ===== API Layer — Backend Interface Stubs =====
// Swap BASE_URL to real backend when ready

const API = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || '/api',

  async request(endpoint, method = 'GET', body = null) {
    const headers = { 'Content-Type': 'application/json' };
    const token = typeof window !== 'undefined' ? localStorage.getItem('ca_token') : null;
    if (token) headers['Authorization'] = `Bearer ${token}`;
    const config = { method, headers };
    if (body) config.body = JSON.stringify(body);
    try {
      const res = await fetch(`${this.BASE_URL}${endpoint}`, config);
      if (!res.ok) throw new Error(`API Error: ${res.status}`);
      return await res.json();
    } catch (e) {
      console.warn(`[API] ${method} ${endpoint} failed:`, e.message);
      return null;
    }
  },

  // Products
  async getProducts(params = {}) {
    const qs = new URLSearchParams(params).toString();
    return this.request(`/products${qs ? '?' + qs : ''}`);
  },
  async getProduct(slug) {
    return this.request(`/products/${slug}`);
  },

  // Cart (client-side via localStorage, swap for API later)
  getCart() {
    if (typeof window === 'undefined') return [];
    return JSON.parse(localStorage.getItem('ca_cart') || '[]');
  },
  saveCart(cart) {
    if (typeof window !== 'undefined') localStorage.setItem('ca_cart', JSON.stringify(cart));
  },
  addToCart(productId, qty = 1, variant = null) {
    const cart = this.getCart();
    const existing = cart.find((i) => i.id === productId && JSON.stringify(i.variant) === JSON.stringify(variant));
    if (existing) existing.qty += qty;
    else cart.push({ id: productId, qty, variant });
    this.saveCart(cart);
    return cart;
  },
  updateCartQty(index, qty) {
    const cart = this.getCart();
    if (cart[index]) cart[index].qty = qty;
    this.saveCart(cart);
    return cart;
  },
  removeFromCart(index) {
    const cart = this.getCart();
    cart.splice(index, 1);
    this.saveCart(cart);
    return cart;
  },
  clearCart() {
    if (typeof window !== 'undefined') localStorage.removeItem('ca_cart');
  },

  // Auth
  async login(email, password) {
    const data = await this.request('/auth/login', 'POST', { email, password });
    if (data?.token) {
      localStorage.setItem('ca_token', data.token);
      localStorage.setItem('ca_user', JSON.stringify(data.user));
      return data.user;
    }
    // Fallback mock
    const user = { id: Date.now(), email, name: email.split('@')[0] };
    localStorage.setItem('ca_user', JSON.stringify(user));
    localStorage.setItem('ca_token', 'mock_' + Date.now());
    return user;
  },
  async register(name, email, password) {
    const data = await this.request('/auth/register', 'POST', { name, email, password });
    if (data?.token) {
      localStorage.setItem('ca_token', data.token);
      localStorage.setItem('ca_user', JSON.stringify(data.user));
      return data.user;
    }
    const user = { id: Date.now(), name, email };
    localStorage.setItem('ca_user', JSON.stringify(user));
    localStorage.setItem('ca_token', 'mock_' + Date.now());
    return user;
  },
  logout() {
    localStorage.removeItem('ca_token');
    localStorage.removeItem('ca_user');
  },
  getUser() {
    if (typeof window === 'undefined') return null;
    return JSON.parse(localStorage.getItem('ca_user') || 'null');
  },
  isLoggedIn() {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem('ca_token');
  },

  // Checkout
  async checkout(orderData) {
    const data = await this.request('/checkout', 'POST', orderData);
    if (data) return data;
    return { success: true, orderId: 'CA-' + Date.now() };
  },

  // Newsletter
  async subscribe(email) {
    const data = await this.request('/newsletter/subscribe', 'POST', { email });
    if (data) return data;
    return { success: true };
  },

  // Contact
  async contact(formData) {
    const data = await this.request('/contact', 'POST', formData);
    if (data) return data;
    return { success: true };
  },
};

export default API;
