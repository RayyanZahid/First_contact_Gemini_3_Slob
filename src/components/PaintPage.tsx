import { Link } from 'react-router-dom';

function PaintPage() {
  // Colors for the bottom palette
  const colors = [
    '#000000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080', '#808040', '#004040', '#0080ff', '#004080', '#8000ff', '#804000',
    '#ffffff', '#c0c0c0', '#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff', '#ff00ff', '#ffff80', '#00ff80', '#80ffff', '#8080ff', '#ff8000', '#ff8080'
  ];

  // Tools for the side toolbar
  const tools = [
    'free-form-select', 'select',
    'eraser', 'fill',
    'eyedropper', 'zoom',
    'pencil', 'brush',
    'airbrush', 'text',
    'line', 'curve',
    'rect', 'polygon',
    'ellipse', 'rounded-rect'
  ];

  return (
    <div className="win95-theme w-full h-screen bg-[#008080] flex items-center justify-center font-sans select-none">
      
      {/* Main Window */}
      <div className="w-[800px] h-[600px] bg-[#c0c0c0] border-2 border-white border-r-black border-b-black shadow-lg flex flex-col">
        
        {/* Title Bar */}
        <div className="bg-[#000080] px-1 py-0.5 flex justify-between items-center">
          <div className="flex items-center gap-2">
             {/* Minimal icon placeholder */}
             <div className="w-4 h-4 bg-white border border-gray-500"></div>
             <span className="text-white font-bold text-sm tracking-wide">untitled - Paint</span>
          </div>
          <div className="flex gap-0.5">
            <button className="w-4 h-3.5 bg-[#c0c0c0] border border-white border-r-black border-b-black flex items-center justify-center active:border-black active:border-r-white active:border-b-white text-[8px] leading-none font-bold">_</button>
            <button className="w-4 h-3.5 bg-[#c0c0c0] border border-white border-r-black border-b-black flex items-center justify-center active:border-black active:border-r-white active:border-b-white text-[8px] leading-none font-bold">□</button>
            <Link to="/" className="w-4 h-3.5 bg-[#c0c0c0] border border-white border-r-black border-b-black flex items-center justify-center active:border-black active:border-r-white active:border-b-white text-[8px] leading-none font-bold">X</Link>
          </div>
        </div>

        {/* Menu Bar */}
        <div className="flex gap-4 text-sm px-2 py-1 border-b border-white relative">
          <div className="relative group">
             <span className="underline cursor-pointer hover:bg-[#000080] hover:text-white px-1">F</span>ile
             {/* Dropdown for File */}
             <div className="hidden group-hover:block absolute top-full left-0 bg-[#c0c0c0] border-2 border-white border-r-black border-b-black shadow-xl min-w-[150px] z-50">
                <div className="px-4 py-1 hover:bg-[#000080] hover:text-white cursor-pointer">New</div>
                <div className="px-4 py-1 hover:bg-[#000080] hover:text-white cursor-pointer">Open...</div>
                <div className="px-4 py-1 hover:bg-[#000080] hover:text-white cursor-pointer">Save</div>
                <div className="border-t border-gray-500 my-1"></div>
                <Link to="/ai-slob-plus" className="block px-4 py-1 hover:bg-[#000080] hover:text-white cursor-pointer no-underline text-inherit">AI Slob PLUS</Link>
                <div className="border-t border-gray-500 my-1"></div>
                <div className="px-4 py-1 hover:bg-[#000080] hover:text-white cursor-pointer">Exit</div>
             </div>
          </div>
          <span className="underline cursor-pointer hover:bg-[#000080] hover:text-white px-1">E</span>dit
          <span className="underline cursor-pointer hover:bg-[#000080] hover:text-white px-1">V</span>iew
          <span className="underline cursor-pointer hover:bg-[#000080] hover:text-white px-1">I</span>mage
          <span className="underline cursor-pointer hover:bg-[#000080] hover:text-white px-1">O</span>ptions
          <span className="underline cursor-pointer hover:bg-[#000080] hover:text-white px-1">H</span>elp
        </div>

        {/* Main Area */}
        <div className="flex-1 flex gap-1 p-1 overflow-hidden">
          
          {/* Toolbar */}
          <div className="w-12 flex flex-wrap content-start gap-0.5">
            {tools.map((_tool, i) => (
               <button key={i} className={`w-5 h-5 border border-white border-r-gray-500 border-b-gray-500 active:border-black bg-[#c0c0c0] flex items-center justify-center ${i===6 ? 'bg-white border-black border-r-white border-b-white' : ''}`}>
                  {/* Simple ASCII or Block placeholders for icons */}
                  <div className="w-3 h-3 bg-transparent border border-gray-400 opacity-50"></div>
               </button>
            ))}
            <div className="w-10 h-12 border border-gray-500 border-r-white border-b-white mt-1 p-1 bg-[#c0c0c0] shadow-inner-sharp">
               {/* Selection options placeholder */}
            </div>
          </div>

          {/* Canvas Container */}
          <div className="flex-1 bg-[#808080] border border-gray-500 shadow-inner p-1 overflow-auto">
             <div className="bg-white w-full h-full shadow-sm cursor-crosshair relative">
                {/* The Canvas */}
                <div className="absolute top-10 left-20 text-black font-serif text-lg select-none pointer-events-none">
                   (Drawing Area)
                </div>
             </div>
          </div>
        </div>

        {/* Footer / Color Palette */}
        <div className="h-12 border-t border-white flex items-center p-1 gap-2">
           {/* Selected Colors */}
           <div className="w-8 h-8 border border-gray-500 shadow-inner relative bg-[#c0c0c0]">
              <div className="w-4 h-4 bg-black absolute top-1 left-1 border border-gray-500 z-10"></div>
              <div className="w-4 h-4 bg-white absolute top-3 left-3 border border-gray-500"></div>
           </div>

           {/* Palette */}
           <div className="flex flex-wrap w-64 gap-0.5">
              {colors.map((c, i) => (
                <div key={i} className="w-3 h-3 border border-gray-600" style={{backgroundColor: c}}></div>
              ))}
           </div>
           
           <div className="flex-1"></div>
        </div>

        {/* Status Bar */}
        <div className="h-5 border-t border-white bg-[#c0c0c0] flex items-center px-2 text-xs gap-4 shadow-inner text-gray-600">
           <span className="flex-1">For Help, click Help Topics on the Help Menu.</span>
           <div className="border border-gray-500 w-16 text-center">111, 234</div>
        </div>

      </div>
    </div>
  );
}

export default PaintPage;
