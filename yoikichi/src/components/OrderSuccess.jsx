import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center space-y-8 animate-in fade-in zoom-in duration-700">
        
        {/* Animated Checkmark */}
        <div className="flex justify-center">
          <div className="w-24 h-24 bg-purple-600/20 rounded-full flex items-center justify-center border border-purple-500/50 shadow-[0_0_50px_rgba(168,85,247,0.2)]">
            <svg className="w-12 h-12 text-purple-500 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="text-4xl font-black italic tracking-tighter uppercase text-white">Order Confirmed!</h1>
          <p className="text-gray-500 text-sm font-medium uppercase tracking-widest leading-relaxed">
            Your drip is on the way. <br /> Check your email for the receipt.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-left space-y-4">
          <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-500">
            <span>Order ID</span>
            <span className="text-white">#AD-992104</span>
          </div>
          <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-500">
            <span>Estimated Delivery</span>
            <span className="text-white">March 22, 2026</span>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-4">
          <Link to="/" className="w-full bg-white text-black py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-purple-600 hover:text-white transition-all shadow-xl">
            Continue Shopping
          </Link>
          <button className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 hover:text-white transition">
            Track Your Order
          </button>
        </div>
      </div>
    </div>
  );
}