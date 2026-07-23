import React from 'react'

const Hero = () => {
  return (
    <section className="h-screen flex items-center justify-center bg-cover bg-center" 
    style={{
        backgroundImage:
        "url('https://images.unsplash.com/photo-1568605114967-8130f3a36994')",
    }}
    >

    <div className="absolute inset-0 bg-black/50"></div>

    <div 
  className="
  relative
  text-center
  text-white
  max-w-2xl
  px-6
  py-10
  bg-white/10
  backdrop-blur-md
  rounded-2xl
  border
  border-white/20
  shadow-2xl
  transition-all
  duration-500
  hover:scale-105
  hover:bg-white/15
  hover:border-violet-400/40
  hover:shadow-violet-500/20
"
> 

    <h1 className="text-4xl md:text-5xl font-bold leading-tight transition-all duration-500 hover:tracking-wide">Find Your dream 
    <span className="text-violet-400">Home</span>
    Today
    </h1>

    <p className="mt-4 text-gray-200">
        Explore the best properties, apartments and luxury homes at the best prices.
    </p>

    <div className="mt-6 flex flex-col md:flex-row gap-3">
    <input
        type="text"
        placeholder="Search location"
        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/60 outline-none transition-all duration-300 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30"
    />

    <button className="px-6 py-3 bg-violet-500 rounded-lg transition-all duration-300 hover:bg-violet-600 hover:scale-105 hover:shadow-lg hover:shadow-violet-500/40">
        Search
    </button>

    </div>

    </div>

    </section>
  );
};

export default Hero
