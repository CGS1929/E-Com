import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-3xl font-black italic tracking-tighter mb-6">ANIME<span className="text-purple-600">DRIP</span></h2>
          <p className="text-gray-500 text-sm max-w-sm leading-relaxed uppercase tracking-tighter">
            We build the future of anime streetwear. Premium quality drops for the true Otakus. No compromises.
          </p>
        </div>
        <div>
          <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white mb-6">Support</h4>
          <ul className="text-gray-500 text-xs space-y-4 font-bold uppercase tracking-widest">
            <li className="hover:text-purple-500 cursor-pointer">Track Order</li>
            <li className="hover:text-purple-500 cursor-pointer">Returns</li>
            <li className="hover:text-purple-500 cursor-pointer">Privacy Policy</li>
          </ul>
        </div>
        <div>
          <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white mb-6">Social</h4>
          <ul className="text-gray-500 text-xs space-y-4 font-bold uppercase tracking-widest">
            <li className="hover:text-purple-500 cursor-pointer">Instagram</li>
            <li className="hover:text-purple-500 cursor-pointer">Twitter</li>
            <li className="hover:text-purple-500 cursor-pointer">Discord</li>
          </ul>
        </div>
      </div>
      <div className="text-center border-t border-white/5 pt-10">
        <p className="text-[9px] text-gray-700 font-black tracking-[0.5em] uppercase">© 2026 ANIMEDRIP INC. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  );
}