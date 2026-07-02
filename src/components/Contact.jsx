import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative py-24 px-6 md:px-10 bg-slate-900 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-violet-600/10 blur-3xl rounded-full -z-10"></div>

      {/* Heading */}
      <div className="max-w-6xl mx-auto text-center mb-14">
        <span className="uppercase tracking-widest text-sm text-violet-400 font-medium">
          Contact Us
        </span>

        <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">
          Let's Find Your <span className="text-violet-500">Dream Home</span>
        </h2>

        <p className="text-white/60 mt-4 max-w-2xl mx-auto">
          Have questions about buying, selling, or renting a property? Our team
          is ready to help you every step of the way.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        {/* Left Side */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8">
          <h3 className="text-2xl font-semibold text-white mb-6">
            Get In Touch
          </h3>

          <div className="space-y-6">
            <div>
              <h4 className="text-violet-400 font-semibold">📍 Address</h4>
              <p className="text-white/70 mt-1">
                Main Shahrah-e-Faisal, Karachi, Pakistan
              </p>
            </div>

            <div>
              <h4 className="text-violet-400 font-semibold">📞 Phone</h4>
              <p className="text-white/70 mt-1">+92 300 1234567</p>
            </div>

            <div>
              <h4 className="text-violet-400 font-semibold">✉️ Email</h4>
              <p className="text-white/70 mt-1">
                Hammad@dreamestate.com
              </p>
            </div>

            <div>
              <h4 className="text-violet-400 font-semibold">Working Hours</h4>
              <p className="text-white/70 mt-1">
                Monday - Saturday
                <br />
                9:00 AM - 7:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8">
          <form className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:border-violet-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:border-violet-500"
            />

            <input
              type="text"
              placeholder="Subject"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:border-violet-500"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/50 resize-none focus:outline-none focus:border-violet-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-violet-500 hover:bg-violet-600 text-white font-semibold py-3 rounded-lg transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;