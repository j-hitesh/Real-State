import React, { useEffect, useState } from "react";

export default function Banner() {
  const images = [
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=60",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=60",
    "https://images.unsplash.com/photo-1599423300746-b62533397364?w=800&q=60",
    "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800&q=60",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full h-[250px] sm:h-[350px] md:h-[450px] overflow-hidden rounded-lg mt-16 shadow-lg">
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Banner ${index}`}
          loading="eager"
          decoding="async"
          className={`absolute w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Overlay text */}
      <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-white text-center">
        <h1 className="text-2xl md:text-4xl font-bold drop-shadow-lg">
          Find Your Dream Home
        </h1>
        <p className="text-sm md:text-lg mt-2">
          Buy • Rent • Sell with Confidence
        </p>
      </div>
    </div>
  );
}
