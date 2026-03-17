import React, { useState } from 'react';

export default function ProductModal({ product, closeModel, addToCart }) {
  const [size, setSize] = useState('L');
  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

  if (!product) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4">
      <div className="bg-gray-900 rounded-2xl max-w-4xl w-full flex flex-col md:flex-row overflow-hidden border border-gray-700 relative">
        <button onClick={closeModel} className="absolute top-4 right-4 text-gray-400 hover:text-white text-3xl font-bold z-10">
          &times;
        </button>
        
        {/* Left: Image */}
        <div className="md:w-1/2 bg-gray-800">
          <img src={product.image} alt={product.title} className="w-full h-[400px] md:h-[500px] object-cover" />
        </div>
        
        {/* Right: Details */}
        <div className="md:w-1/2 p-8 text-white flex flex-col justify-center">
          <h2 className="text-3xl font-black mb-2">{product.title}</h2>
          <p className="text-2xl text-purple-400 font-bold mb-6">₹{product.price}</p>
          
          <div className="mb-6">
            <h3 className="text-gray-400 mb-3 font-semibold">SELECT SIZE</h3>
            <div className="flex gap-3">
              {sizes.map(s => (
                <button 
                  key={s}
                  onClick={() => setSize(s)}
                  className={`w-12 h-12 rounded-lg font-bold border transition ${size === s ? 'bg-purple-600 border-purple-600 text-white' : 'border-gray-600 text-gray-400 hover:border-purple-400'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <p className="text-gray-400 mb-8 leading-relaxed">
            Premium 100% cotton oversized drop-shoulder t-shirt. High-density anime print that never fades. Wash in cold water.
          </p>

          <button 
            onClick={() => {
              addToCart({ ...product, selectedSize: size });
              closeModel();
            }}
            className="w-full bg-white text-black hover:bg-gray-200 py-4 rounded-xl font-black text-lg transition shadow-[0_0_15px_rgba(255,255,255,0.2)]">
            Add to Cart - {size}
          </button>
        </div>
      </div>
    </div>
  );
}