import React from 'react';

export default function Categories() {
  const animes = ["Naruto", "One Piece", "Jujutsu Kaisen", "Demon Slayer", "Dragon Ball Z"];
  
  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <h2 className="text-2xl text-white font-bold mb-6 border-l-4 border-purple-500 pl-3">SHOP BY ANIME</h2>
      <div className="flex flex-wrap gap-4">
        {animes.map((anime, index) => (
          <div 
            key={index} 
            className="bg-gray-800 text-gray-300 px-6 py-3 rounded-lg font-semibold cursor-pointer hover:bg-purple-600 hover:text-white transition border border-gray-700 hover:border-purple-500"
          >
            {anime}
          </div>
        ))}
      </div>
    </div>
  );
}