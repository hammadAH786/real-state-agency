import React from "react";

const offers = [
  {
    id: 1,
    title: "Zero Brokerage",
    description: "Book select properties this month and pay 0% brokerage fee.",
    tag: "Limited Time",
  },
  {
    id: 2,
    title: "Flexible Financing",
    description: "Get pre-approved home loans with up to 90% financing support.",
    tag: "Popular",
  },
  {
    id: 3,
    title: "Free Legal Assistance",
    description: "Complimentary legal verification and documentation support.",
    tag: "New",
  },
];

const Offers = () => {
  return (
    <section
      id="offer"
      className="relative py-24 px-6 md:px-10 overflow-hidden bg-slate-900"
    >
      {/* Background accent glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-violet-600/10 blur-3xl rounded-full -z-10"></div>

      <div className="max-w-6xl mx-auto text-center mb-14">
        <span className="text-violet-400 uppercase tracking-widest text-sm font-medium">
          Exclusive Deals
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">
          Current <span className="text-violet-500">Offers</span>
        </h2>
        <p className="text-white/60 mt-4 max-w-xl mx-auto">
          Take advantage of our limited-time offers crafted to make your
          property journey easier and more affordable.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="relative bg-white/10 backdrop-blur-md border border-white/20
            rounded-2xl p-8 text-left hover:border-violet-400/50 hover:bg-white/15
            transition duration-300 group"
          >
            <span className="absolute top-5 right-5 text-xs px-3 py-1 rounded-full
            bg-violet-500/20 text-violet-300 border border-violet-400/30">
              {offer.tag}
            </span>

            <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-violet-400 transition">
              {offer.title}
            </h3>
            <p className="text-white/60 leading-relaxed">{offer.description}</p>

            <button className="mt-6 text-violet-400 font-medium hover:text-violet-300
            transition flex items-center gap-2">
              Claim Offer
              <span className="group-hover:translate-x-1 transition">→</span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Offers;