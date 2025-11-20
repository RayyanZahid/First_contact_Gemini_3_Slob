import { Link } from 'react-router-dom'

function NewspaperPage() {
  return (
    <div className="newspaper-theme p-2 md:p-8 flex justify-center">
      <main className="w-full max-w-5xl bg-[#fdf6e3] shadow-2xl border-2 border-[#2c2c2c] relative overflow-hidden">
        {/* Paper Texture Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-10 mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')]"></div>

        {/* Header Section */}
        <header className="p-6 border-b-4 border-double border-[#2c2c2c] text-center relative z-10">
          <div className="flex justify-between text-xs md:text-sm uppercase tracking-widest mb-4 border-b border-[#2c2c2c] pb-2 font-bold">
            <div className="flex gap-4">
                <span>Vol. 1, No. 1</span>
                <Link to="/paint" className="text-accent-red hover:underline cursor-pointer" title="Open AI Paint">AI Slob</Link>
            </div>
            <span>Wednesday, November 19, 2025</span>
            <span>Price: 5¢</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black tracking-tight uppercase mb-2 transform scale-y-110" style={{ fontFamily: '"Playfair Display", "Times New Roman", serif' }}>
            The Daily Code
          </h1>
          <p className="italic text-lg md:text-xl mt-2 font-medium">"All the Loops That Are Fit to Print"</p>
        </header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#2c2c2c] relative z-10">
          
          {/* Left Column (Hero) */}
          <article className="md:col-span-8 p-6">
            <div className="mb-4 border-b-2 border-[#2c2c2c] pb-2">
              <span className="bg-[#2c2c2c] text-[#fdf6e3] px-2 py-1 text-xs font-bold uppercase tracking-wider">Breaking News</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              Artificial Intelligence Writes Code, Developers Rejoice
            </h2>
            <div className="flex gap-4 mb-6 items-start">
              <div className="w-1/2">
                 {/* Placeholder for main image */}
                 <div className="aspect-video bg-[#2c2c2c] w-full mb-2 grayscale contrast-125 flex items-center justify-center">
                    <span className="text-[#fdf6e3] text-center px-4">FIG 1. THE MACHINE</span>
                 </div>
                 <p className="text-xs text-center italic opacity-70">Fig 1. The machine thinking.</p>
              </div>
              <p className="w-1/2 text-lg leading-relaxed first-letter:text-5xl first-letter:font-bold first-letter:mr-2 first-letter:float-left">
                In a stunning turn of events, the new 'Gemini' system has begun generating entire applications from simple text commands. 
                Experts say productivity is up 300%, though coffee consumption remains dangerously high.
                "It's like magic," says local engineer J. Doe. "But with more syntax errors initially."
              </p>
            </div>
            <div className="columns-2 gap-6 text-sm text-justify leading-snug">
              <p className="mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
                Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
            </div>
          </article>

          {/* Right Column (Sidebar) */}
          <aside className="md:col-span-4 p-6 flex flex-col gap-8">
            {/* Weather Widget */}
            <div className="border-2 border-[#2c2c2c] p-4 text-center bg-[#f0e6d2]">
              <h3 className="font-bold uppercase border-b border-[#2c2c2c] mb-2 pb-1">Weather Forecast</h3>
              <div className="text-4xl font-bold my-2">72°F</div>
              <p className="text-sm italic">Sunny with a chance of bugs.</p>
            </div>

            {/* List of stories */}
            <div>
              <h3 className="font-bold text-xl mb-4 underline decoration-2 underline-offset-4">In Other News</h3>
              <ul className="space-y-4">
                <li className="group cursor-pointer">
                  <h4 className="font-bold group-hover:underline">CSS Grid Finally Understood</h4>
                  <p className="text-sm opacity-80">Local man centers div in just 4 hours.</p>
                </li>
                <li className="group cursor-pointer">
                  <h4 className="font-bold group-hover:underline">Vim User Exits Editor</h4>
                  <p className="text-sm opacity-80">Claims it was an accident.</p>
                </li>
                <li className="group cursor-pointer">
                  <h4 className="font-bold group-hover:underline">Tabs vs Spaces War Ends</h4>
                  <p className="text-sm opacity-80">Peace treaty signed in JSON.</p>
                </li>
              </ul>
            </div>

            {/* Ad */}
            <div className="border-4 border-dashed border-[#2c2c2c] p-4 text-center">
              <h4 className="font-black uppercase text-lg mb-2">Dr. T's Snake Oil</h4>
              <p className="text-sm mb-2">Cures memory leaks, race conditions, and imposter syndrome!</p>
              <button className="bg-[#2c2c2c] text-[#fdf6e3] px-4 py-2 font-bold uppercase hover:bg-opacity-80 transition-colors w-full">Buy Now</button>
            </div>
          </aside>
        </div>

        {/* Footer */}
        <footer className="border-t-4 border-double border-[#2c2c2c] p-4 text-center text-xs font-bold uppercase tracking-widest">
          <p>&copy; 2025 The Vibe Coding Nights. Printed in the Ether.</p>
        </footer>
      </main>
    </div>
  )
}

export default NewspaperPage
