import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product, toggleWishlist, isWishlisted }) {
  // Django media URL handling: Agar image full URL nahi hai, toh backend host add karo
  const imageUrl = product.image.startsWith('http') 
    ? product.image 
    : `http://127.0.0.1:8000${product.image}`;

  return (
    <div className="group relative">
      {/* Wishlist Button */}
      <button 
        onClick={(e) => {
          e.preventDefault(); 
          toggleWishlist(product);
        }}
        className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:scale-110 active:scale-90 transition-all duration-300"
      >
        <svg 
          className={`w-4 h-4 ${isWishlisted ? 'fill-red-500 stroke-red-500' : 'fill-none stroke-white'}`} 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>

      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-gray-900 border border-white/5 group-hover:border-purple-500/50 transition-all duration-500">
          {product.is_sale && (
            <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-md z-10 uppercase">
              SALE
            </span>
          )}
          
          <img 
            src={imageUrl} 
            alt={product.title} 
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" 
          />
        </div>

        <div className="mt-4 text-center sm:text-left">
          <h2 className="text-[13px] font-bold text-gray-500 uppercase tracking-tight truncate group-hover:text-white transition-colors">
            {product.title}
          </h2>
          <div className="flex items-center justify-center sm:justify-start gap-2 mt-1">
            <span className="text-white font-black text-base italic">₹{product.price}</span>
            {product.old_price && (
              <span className="text-gray-700 line-through text-[11px] font-bold italic">₹{product.old_price}</span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}