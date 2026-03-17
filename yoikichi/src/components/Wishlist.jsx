import React from 'react';

export default function Wishlist({ isOpen, onClose, items, toggleWishlist, moveAllToCart }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex justify-end">
      <div className="bg-[#080808] w-full max-w-md h-full shadow-2xl p-8 border-l border-white/10 flex flex-col animate-slide-in">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-2xl font-black italic tracking-tighter uppercase">Favorites <span className="text-gray-700 text-sm not-italic ml-2">({items.length})</span></h2>
          <button onClick={onClose} className="text-gray-500 hover:text-white text-3xl">&times;</button>
        </div>

        <div className="flex-grow overflow-y-auto no-scrollbar space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-4xl mb-4 opacity-20">🖤</p>
              <p className="font-bold uppercase tracking-[0.2em] text-[10px] text-gray-600">Your wishlist is empty</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 items-center group bg-white/5 p-3 rounded-xl border border-white/5">
                <div className="w-16 h-20 bg-gray-900 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.image} className="w-full h-full object-cover" alt="" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-[11px] font-bold uppercase tracking-tight">{item.title}</h3>
                  <p className="text-sm font-black text-purple-500 mt-1 italic">₹{item.price}</p>
                </div>
                <button 
                  onClick={() => toggleWishlist(item)} 
                  className="text-[10px] font-black uppercase tracking-widest text-gray-600 hover:text-red-500 transition"
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="pt-8 border-t border-white/5 mt-auto">
            <button 
              onClick={moveAllToCart}
              className="w-full bg-white text-black py-4 rounded-xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-purple-600 hover:text-white transition-all shadow-xl active:scale-[0.98]"
            >
              Move All to Bag & Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}