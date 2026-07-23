import React from "react";


const  Header= ()=> {
  return (
    <header className="fixed top-0 left-0 w-full z-50">
    <div className="flex items-center justify-between px-10 py-4
    bh-white/10 backdrop-blur-md border-b border-white/20">

    <div className="text-ul font-bold text-white">
    Estate<span className="text-violet-500">BroZ</span>

    </div>

    <nav className="hidden md:flex space-x-20 text-white">
    <a href="#home" className="hover:text-violet-400 transition">Home</a>
    <a href="#properties" className="hover:text-violet-400 transition">Properties</a>
    <a href="#offer" className="hover:text-violet-400 transition">Offer</a>
    <a href="#contact" className="hover:text-violet-400 transition">Contact</a>

    </nav>

    <button className="px-5 py-2 bg-violet-500 hover:bg-violet-600
    text-white rounded-lg transition">Login</button>
        
    </div>


    
    </header>
  )
}

export default Header;
