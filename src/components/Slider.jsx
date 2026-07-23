import React from "react";

const brands = [
  "Zillow",
  "RE/MAX",
  "Century 21",
  "Keller Williams",
  "Coldwell Banker",
  "Sotheby's Realty",
  "Compass",
  "Berkshire Hathaway",
  "eXp Realty",
  "Redfin",
];

const Slider = () => {
  return (
    <section className="relative py-20 bg-slate-900 overflow-hidden">
      <div className="text-center mb-12">
        <span className="text-violet-400 uppercase tracking-widest text-sm font-medium">
          Trusted Network
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">
          Our Partner <span className="text-violet-500">Agencies</span>
        </h2>
      </div>

      {/* Fade edges */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-slate-900 to-transparent z-10"></div>
      <div className="pointer-events-none absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-slate-900 to-transparent z-10"></div>

      <div className="relative w-full overflow-hidden">
        <div className="ticker-track flex gap-6 w-max">
          {[...brands, ...brands].map((brand, index) => (
            <div
              key={index}
              className="ticker-item flex items-center justify-center
              min-w-[220px] px-8 py-6 rounded-2xl
              bg-white/10 backdrop-blur-md border border-white/20
              text-white/70 font-semibold text-lg whitespace-nowrap
              hover:bg-violet-500/20 hover:border-violet-400/50
              hover:text-violet-300 hover:scale-105
              transition-all duration-300 cursor-pointer"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .ticker-track {
          animation: ticker-scroll 30s linear infinite;
        }
        .ticker-track:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default Slider;