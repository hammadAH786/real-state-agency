import React from "react";

const properties = [
  {
    id: 1,
    title: "Modern Family House",
    location: "Karachi, Pakistan",
    price: "$120,000",
    beds: "4 Beds",
    baths: "3 Baths",
    area: "2400 sqft",
    tag: "Featured",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
  },
  {
    id: 2,
    title: "Luxury Villa",
    location: "Dubai, UAE",
    price: "$450,000",
    beds: "5 Beds",
    baths: "4 Baths",
    area: "4200 sqft",
    tag: "Luxury",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  },
  {
    id: 3,
    title: "City Apartment",
    location: "London, UK",
    price: "$220,000",
    beds: "3 Beds",
    baths: "2 Baths",
    area: "1800 sqft",
    tag: "New",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
  },
];

const Cards = () => {
  return (
    <section
      id="properties"
      className="relative py-24 px-6 md:px-10 bg-slate-900 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-violet-600/10 blur-3xl rounded-full -z-10"></div>

      {/* Heading */}
      <div className="max-w-6xl mx-auto text-center mb-14">
        <span className="uppercase tracking-widest text-sm text-violet-400 font-medium">
          Premium Collection
        </span>

        <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">
          Featured <span className="text-violet-500">Properties</span>
        </h2>

        <p className="text-white/60 mt-4 max-w-2xl mx-auto">
          Discover hand-picked luxury homes and apartments designed for
          comfort, elegance and modern living.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {properties.map((item) => (
          <div
            key={item.id}
            className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl overflow-hidden hover:border-violet-500 transition-all duration-500 hover:-translate-y-3"
          >
            {/* Image */}
            <div className="relative overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover transition duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>

              {/* Tag */}
              <span className="absolute top-4 left-4 bg-violet-500 text-white text-xs px-3 py-1 rounded-full">
                {item.tag}
              </span>

              {/* Price */}
              <span className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-xl font-semibold border border-white/20">
                {item.price}
              </span>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-white">
                {item.title}
              </h3>

              <p className="text-white/60 mt-2">
                📍 {item.location}
              </p>

              <div className="flex justify-between mt-6 text-sm text-white/70 border-t border-white/10 pt-5">
                <span>{item.beds}</span>
                <span>{item.baths}</span>
                <span>{item.area}</span>
              </div>

              <button className="mt-8 w-full bg-violet-500 hover:bg-violet-600 text-white py-3 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/30">
                View Details →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Cards;