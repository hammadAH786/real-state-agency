import React from "react";

const Footer = () => {
  return (
    <footer className="relative bg-slate-950 border-t border-white/10 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[500px] h-[500px] bg-violet-600/10 blur-3xl rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Logo & About */}
          <div>
            <h2 className="text-3xl font-bold text-white">
              Dream<span className="text-violet-500">Estate</span>
            </h2>

            <p className="text-white/60 mt-4 leading-7">
              Helping families discover beautiful homes with trust,
              comfort and modern living. Find your dream property
              with confidence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-white/60">
              <li>
                <a href="#" className="hover:text-violet-400 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-violet-400 transition">
                  Properties
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-violet-400 transition">
                  Offers
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-violet-400 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-5">
              Services
            </h3>

            <ul className="space-y-3 text-white/60">
              <li className="hover:text-violet-400 transition cursor-pointer">
                Buy Property
              </li>

              <li className="hover:text-violet-400 transition cursor-pointer">
                Sell Property
              </li>

              <li className="hover:text-violet-400 transition cursor-pointer">
                Rent Homes
              </li>

              <li className="hover:text-violet-400 transition cursor-pointer">
                Property Consultation
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white text-xl font-semibold mb-5">
              Newsletter
            </h3>

            <p className="text-white/60 mb-5">
              Subscribe to receive the latest property updates and exclusive offers.
            </p>

            <div className="flex">
              <input
                type="email"
                placeholder="Your Email"
                className="flex-1 bg-white/10 border border-white/20 rounded-l-lg px-4 py-3 text-white placeholder:text-white/40 outline-none focus:border-violet-500"
              />

              <button className="bg-violet-500 hover:bg-violet-600 px-5 rounded-r-lg text-white transition">
                Join
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between">

          <p className="text-white/50 text-sm">
            © 2026 DreamEstate. All Rights Reserved.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0 text-white/60">

            <a href="#" className="hover:text-violet-400 transition">
              Facebook
            </a>

            <a href="#" className="hover:text-violet-400 transition">
              Instagram
            </a>

            <a href="#" className="hover:text-violet-400 transition">
              LinkedIn
            </a>

            <a href="#" className="hover:text-violet-400 transition">
              Twitter
            </a>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;