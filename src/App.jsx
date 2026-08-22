import React from 'react';
import bgImage from '../photo_2026-08-21_12-34-49.jpg';
import logo from '../assets/B - 1920 X 1080 px - 72 dpi-08.png';

function App() {
  return (
    <div className="min-h-[100dvh] w-full bg-black text-white flex items-end md:items-center relative overflow-hidden pb-32 md:pb-0">
      
      {/* Zoomed and Shifted Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-[position:55%_center] md:bg-center scale-[1.25] origin-bottom md:scale-[1.35] md:origin-center md:translate-x-[15%] transition-transform duration-1000"
        style={{ backgroundImage: `url(${bgImage})` }}
      ></div>

      {/* Dark gradient overlay: Fade from bottom on mobile (text at bottom), horizontal fade on desktop */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent md:bg-gradient-to-r md:from-black/95 md:via-black/70 md:to-transparent z-0"></div>

      {/* Mobile Logo: Absolutely positioned at top center (outside glass box to avoid transform trapping) */}
      <img 
        src={logo} 
        alt="Silverback Mobility Solution Logo" 
        className="absolute top-[-20px] left-1/2 -translate-x-1/2 w-64 sm:w-72 h-auto object-contain z-30 drop-shadow-2xl md:hidden" 
      />

      {/* Grid container spanning full width to push text completely left */}
      <div className="z-10 w-full px-6 md:px-24 grid grid-cols-1 md:grid-cols-[45%_55%]">
        
        <div className="glass-effect rounded-2xl p-6 sm:p-8 md:p-12 shadow-2xl animate-fade-in-up w-full text-left border-l-4 border-l-red-600">
          
          {/* Desktop Logo: Static inside the glass box */}
          <img 
            src={logo} 
            alt="Silverback Mobility Solution Logo" 
            className="hidden md:block w-80 -mb-4 h-auto object-contain -ml-1 relative z-30" 
          />
         
            
          <div className="hidden md:block h-px w-16 sm:w-24 bg-gradient-to-r from-red-600 to-transparent mb-4 md:mb-5"></div>
          
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2">
           Website Under Maintenance
          </h3>
          <div className="md:hidden h-px w-16 sm:w-24 bg-gradient-to-r from-red-600 to-transparent mb-4 md:mb-5"></div>
          <p className="text-gray-400 text-base sm:text-lg md:text-xl leading-relaxed">
            We are currently upgrading our systems to provide you with an even better mobility experience. We'll be back shortly.
          </p>
        </div>
        
        {/* Empty div for the right half to let the background bike show clearly */}
        <div className="hidden md:block"></div>

      </div>
      
      {/* Footer text */}
      <div className="absolute bottom-10 md:bottom-6 w-full text-center z-10">
        <p className="text-white text-xs md:text-sm opacity-90 tracking-wide">
          &copy; 2026 Silverback Mobility Solution PVT LTD.
        </p>
      </div>
    </div>
  );
}

export default App;
