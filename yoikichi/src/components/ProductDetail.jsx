import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import ProductCard from './ProductCard';

export default function ProductDetail({ products, addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState('M');
  const product = products.find((p) => p.id === parseInt(id));

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  if (!product) return null;
  const related = products.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <button onClick={() => navigate('/')} className="mb-12 text-[10px] font-bold tracking-[0.3em] text-gray-500 hover:text-purple-500 transition-all uppercase">
          ← Back to Catalog
        </button>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 mb-32">
          {/* Left: Premium Image Display */}
          <div className="lg:w-1/2">
            <div className="relative aspect-[4/5] bg-gray-900 rounded-3xl overflow-hidden border border-white/5 shadow-2xl group">
              <img src={product.image} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-1000" alt="" />
              {product.isSale && <span className="absolute top-6 left-6 bg-red-600 px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest">SALE</span>}
            </div>
          </div>

          {/* Right: Info */}
          <div className="lg:w-1/2 flex flex-col py-4">
            <div className="mb-10">
              <p className="text-purple-500 font-black text-xs uppercase tracking-[0.3em] mb-4">Authentic Streetwear</p>
              <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter uppercase leading-[0.9] mb-6">{product.title}</h1>
              <div className="flex items-center gap-4">
                <span className="text-3xl font-black">₹{product.price}</span>
                {product.oldPrice && <span className="text-gray-600 line-through text-lg font-bold">₹{product.oldPrice}</span>}
              </div>
            </div>

            <div className="mb-12">
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-6">Select Your Fit</p>
              <div className="flex gap-4">
                {['S', 'M', 'L', 'XL'].map(size => (
                  <button key={size} onClick={() => setSelectedSize(size)} 
                    className={`w-14 h-14 rounded-xl font-black text-sm border-2 transition-all duration-300 ${selectedSize === size ? 'bg-white text-black border-white' : 'border-white/10 text-gray-500 hover:border-white/30'}`}>
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={() => addToCart({ ...product, selectedSize })}
              className="w-full bg-purple-600 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all shadow-[0_20px_40px_rgba(168,85,247,0.2)] mb-12">
              Add To Bag
            </button>

            {/* Info Accordion Style */}
            <div className="space-y-6 border-t border-white/5 pt-8">
              <div className="flex items-start gap-4">
                <span className="text-xl">🧵</span>
                <div>
                  <h4 className="text-[11px] font-black uppercase tracking-widest text-gray-200">Heavyweight Cotton</h4>
                  <p className="text-xs text-gray-500 mt-1">240 GSM, 100% premium combed cotton for a thick, premium feel.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="text-xl">📦</span>
                <div>
                  <h4 className="text-[11px] font-black uppercase tracking-widest text-gray-200">Express Delivery</h4>
                  <p className="text-xs text-gray-500 mt-1">Ships in 24-48 hours. Delivered in 3-5 business days.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Section */}
        <div className="border-t border-white/5 pt-20">
            <h2 className="text-2xl font-black italic tracking-tighter uppercase mb-12">Complete The Look</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
                {related.map(p => (
                    <Link key={p.id} to={`/product/${p.id}`}>
                        <ProductCard product={p} />
                    </Link>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}