import React from 'react';

export default function Hero() {
  return (
    <div className="bg-gradient-to-r from-purple-900 to-gray-900 text-white py-20 px-8 text-center rounded-2xl mx-auto my-6 shadow-2xl max-w-6xl border border-gray-800">
      <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-widest uppercase">
        Wear Your <span className="text-purple-400">Anime</span> Spirit
      </h1>
      <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
        Premium quality, oversized fits, and exclusive drops. Level up your wardrobe today.
      </p>
      {/* Yahan aap apne banaye hue custom graphic ka background bhi laga sakte hain aage chal kar */}
      <button className="bg-white text-black px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-200 transition shadow-[0_0_15px_rgba(168,85,247,0.5)]">
        Shop The Collection
      </button>
    </div>
  );
}