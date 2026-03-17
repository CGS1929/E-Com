import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Cart({ isOpen, closeCart, cartItems, updateQuantity, clearCart }) {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = async () => {
    if (cartItems.length === 0) return;
    
    const token = localStorage.getItem('access');
    if (!token) {
      alert("Please login to place your order!");
      return;
    }

    setIsProcessing(true);
    
    try {
      const orderData = {
        cartItems: cartItems,
        totalPrice: total
      };

      const res = await axios.post('http://127.0.0.1:8000/api/checkout/', orderData, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (res.status === 201) {
        // Order Success
        navigate('/order-success');
        clearCart(); // App.jsx mein ye function create karein
        closeCart();
      }
    } catch (err) {
      alert("Checkout failed. Please try again.");
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex justify-end">
      <div className="absolute inset-0" onClick={closeCart}></div>
      <div className="relative bg-[#0a0a0a] w-full max-w-md h-full p-8 border-l border-white/10 flex flex-col">
        
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-2xl font-black italic tracking-tighter uppercase">Your Bag</h2>
          <button onClick={closeCart} className="text-gray-500 hover:text-white text-3xl">&times;</button>
        </div>

        <div className="flex-grow overflow-y-auto space-y-6 no-scrollbar">
          {cartItems.length === 0 ? (
            <p className="text-center opacity-20 uppercase tracking-widest text-xs py-20">Bag is empty</p>
          ) : (
            cartItems.map((item) => (
              <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4 items-center bg-white/5 p-4 rounded-2xl border border-white/5">
                <img src={item.image.startsWith('http') ? item.image : `http://127.0.0.1:8000${item.image}`} className="w-16 h-20 object-cover rounded-lg" alt="" />
                <div className="flex-grow">
                  <h3 className="text-[11px] font-black uppercase">{item.title}</h3>
                  <p className="text-[10px] text-purple-400 font-bold">SIZE: {item.selectedSize}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <button onClick={() => updateQuantity(item.id, item.selectedSize, -1)} className="text-gray-500 hover:text-white">-</button>
                    <span className="text-xs font-black">₹{item.price * item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.selectedSize, 1)} className="text-gray-500 hover:text-white">+</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="pt-8 border-t border-white/5">
            <div className="flex justify-between mb-6">
              <span className="text-xs font-black text-gray-500 uppercase">Total</span>
              <span className="text-2xl font-black italic">₹{total}</span>
            </div>
            <button 
              onClick={handleCheckout}
              disabled={isProcessing}
              className="w-full py-5 bg-purple-600 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-white hover:text-black transition-all flex justify-center gap-3 disabled:opacity-50"
            >
              {isProcessing ? "Processing Drip..." : "Confirm Order"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}