import React, { useState } from 'react';
import axios from 'axios';

export default function AuthModal({ isOpen, onClose }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (isLogin) {
        // --- LOGIN ---
        const res = await axios.post('http://127.0.0.1:8000/api/login/', {
          username: formData.username,
          password: formData.password
        });
        localStorage.setItem('access', res.data.access);
        localStorage.setItem('refresh', res.data.refresh);
        localStorage.setItem('username', formData.username); // UI par naam dikhane ke liye
        onClose();
        window.location.reload(); 
      } else {
        // --- SIGNUP ---
        await axios.post('http://127.0.0.1:8000/api/signup/', formData);
        alert("Account Created! Please Login.");
        setIsLogin(true);
      }
    } catch (err) {
      setError(err.response?.data?.detail || "Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-xl z-[200] flex items-center justify-center p-6">
      <div className="bg-[#0a0a0a] w-full max-w-md p-10 rounded-3xl border border-white/10 relative overflow-hidden shadow-[0_0_50px_rgba(168,85,247,0.15)]">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-white text-2xl">&times;</button>

        <h2 className="text-3xl font-black italic tracking-tighter uppercase mb-2">
          {isLogin ? 'Welcome Back' : 'Join the Crew'}
        </h2>
        <p className="text-gray-500 text-[10px] uppercase tracking-widest mb-8">
          {isLogin ? 'Enter your credentials' : 'Create your otaku account'}
        </p>

        {error && <p className="text-red-500 text-[10px] font-bold uppercase mb-4 bg-red-500/10 p-3 rounded-xl border border-red-500/20">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="text" 
            placeholder="USERNAME" 
            required
            className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-xs focus:ring-1 focus:ring-purple-500 outline-none transition-all"
            onChange={(e) => setFormData({...formData, username: e.target.value})}
          />
          
          {!isLogin && (
            <input 
              type="email" 
              placeholder="EMAIL ADDRESS" 
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-xs focus:ring-1 focus:ring-purple-500 outline-none transition-all"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          )}

          <input 
            type="password" 
            placeholder="PASSWORD" 
            required
            className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-xs focus:ring-1 focus:ring-purple-500 outline-none transition-all"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-white text-black py-4 rounded-xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-purple-600 hover:text-white transition-all active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
          </button>
        </form>

        <button 
          onClick={() => setIsLogin(!isLogin)}
          className="w-full mt-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest hover:text-white transition"
        >
          {isLogin ? "Don't have an account? Sign Up" : "Already a member? Login"}
        </button>
      </div>
    </div>
  );
}