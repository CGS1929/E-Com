import React, { useState, useEffect, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';

// Components
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Wishlist from './components/Wishlist';
import ProductDetail from './components/ProductDetail';
import AuthModal from './components/AuthModal';
import OrderSuccess from './components/OrderSuccess';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const savedUser = localStorage.getItem('username');
    if (savedUser) setUser(savedUser);

    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://127.0.0.1:8000/api/products/');
        setProducts(res.data);
      } catch (err) {
        console.error("API Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // --- Cart Control Functions ---
  const clearCart = () => {
    setCartItems([]);
  };

  const updateQuantity = (id, size, change) => {
    setCartItems(prev => prev.map(item => 
      (item.id === id && item.selectedSize === size) 
      ? { ...item, quantity: Math.max(0, item.quantity + change) } 
      : item
    ).filter(i => i.quantity > 0));
  };

  const addToCart = (item) => {
    setCartItems(prev => {
      const exists = prev.find(i => i.id === item.id && i.selectedSize === item.selectedSize);
      if (exists) return prev.map(i => i === exists ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    window.location.reload();
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === "All" ? true : activeCategory === "SALE" ? p.is_sale : p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchTerm, activeCategory]);

  return (
    <Router>
      <div className="min-h-screen bg-[#050505] text-white selection:bg-purple-600/30">
        
        {/* Nav Bar */}
        <nav className="bg-black/80 backdrop-blur-xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center sticky top-0 z-50 border-b border-white/5">
          <Link to="/" className="text-2xl font-black italic tracking-tighter uppercase">YOIK<span className="text-purple-600">ICHI</span></Link>
          
          <div className="relative w-full md:w-96">
            <input type="text" placeholder="Search drip..." className="w-full bg-white/5 border border-white/10 rounded-full px-12 py-2.5 text-xs focus:ring-1 focus:ring-purple-500 outline-none" onChange={(e) => setSearchTerm(e.target.value)} />
            <span className="absolute left-4 top-3 opacity-20 text-xs">🔍</span>
          </div>

          <div className="flex items-center gap-6">
            <button onClick={() => setIsWishlistOpen(true)} className="relative hover:text-purple-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              {wishlistItems.length > 0 && <span className="absolute -top-1 -right-1 bg-purple-600 text-[8px] font-bold px-1 rounded-full">{wishlistItems.length}</span>}
            </button>

            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-black uppercase text-purple-500 italic">Hi, {user}</span>
                <button onClick={handleLogout} className="text-[10px] font-black uppercase tracking-widest text-red-500 hover:text-white transition">Logout</button>
              </div>
            ) : (
              <button onClick={() => setIsAuthOpen(true)} className="text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition">Login</button>
            )}

            <button onClick={() => setIsCartOpen(true)} className="bg-white text-black px-6 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-purple-600 hover:text-white transition-all shadow-lg">
              BAG ({cartItems.reduce((a, b) => a + b.quantity, 0)})
            </button>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <section className="max-w-7xl mx-auto px-6 mt-12 mb-20">
                <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-8">
                  {["All", "SALE", "Naruto", "One Piece", "Jujutsu Kaisen"].map(cat => (
                    <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-8 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border ${activeCategory === cat ? 'bg-purple-600 border-purple-600' : 'border-white/10 text-gray-500'}`}>{cat}</button>
                  ))}
                </div>
                {loading ? (
                   <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div></div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-12">
                    {filteredProducts.map(p => (
                      <ProductCard key={p.id} product={p} toggleWishlist={(prod) => setWishlistItems(prev => prev.find(i => i.id === prod.id) ? prev.filter(i => i.id !== prod.id) : [...prev, prod])} isWishlisted={wishlistItems.some(i => i.id === p.id)} />
                    ))}
                  </div>
                )}
              </section>
            </>
          } />
          <Route path="/product/:id" element={<ProductDetail products={products} addToCart={addToCart} />} />
          <Route path="/order-success" element={<OrderSuccess />} />
        </Routes>

        <Footer />
        <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
        <Wishlist isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} items={wishlistItems} moveAllToCart={() => { wishlistItems.forEach(i => addToCart({...i, selectedSize: 'M'})); setWishlistItems([]); setIsWishlistOpen(false); setIsCartOpen(true); }} />
        
        {/* Cart Component with clearCart and updateQuantity */}
        <Cart 
          isOpen={isCartOpen} 
          closeCart={() => setIsCartOpen(false)} 
          cartItems={cartItems} 
          updateQuantity={updateQuantity} 
          clearCart={clearCart} 
        />
      </div>
    </Router>
  );
}