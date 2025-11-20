import { useState } from 'react';

function SlobPlusPage() {
  const [query, setQuery] = useState('');

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4 font-['Indie_Flower']">
      
      {/* Title */}
      <h1 className="text-6xl md:text-8xl mb-12 tracking-widest text-gray-800 select-none">
        VIBE CODING
      </h1>

      {/* Search Container */}
      <div className="w-full max-w-2xl relative group">
        {/* The Search Bar (Hand-drawn style border) */}
        <div className="absolute inset-0 bg-gray-200 rounded-full transform translate-y-1 translate-x-1 group-hover:translate-y-2 group-hover:translate-x-2 transition-transform duration-300"></div>
        <div className="relative bg-white border-4 border-black rounded-full flex items-center px-6 py-4 shadow-sm">
          
          {/* Search Icon (SVG) */}
          <svg className="w-8 h-8 text-gray-600 mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>

          {/* Input */}
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
            className="w-full text-3xl outline-none bg-transparent placeholder-gray-400 text-gray-800 font-bold"
          />
        </div>
      </div>

      {/* Footer / Fun Details */}
      <div className="mt-20 text-xl text-gray-500">
        <p>I'm feeling lucky... or just messy.</p>
      </div>

    </div>
  );
}

export default SlobPlusPage;
