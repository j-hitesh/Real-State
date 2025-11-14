import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";

const PropertySlider = ({ title, properties = [] }) => {
  const sliderRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const scroll = (direction) => {
    const { current } = sliderRef;
    if (current) {
      const scrollAmount = 400;
      current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  if (!loaded)
    return (
      <div className="flex justify-center items-center h-48 text-gray-500 text-lg">
        Loading {title}...
      </div>
    );

  return (
    <div className="py-10">
      <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">
        {title}
      </h2>

      <div className="relative">
        <button
          onClick={() => scroll("left")}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white shadow-md rounded-full p-2 hover:bg-blue-600 hover:text-white z-10"
        >
          <svg width="18" height="20" stroke="currentColor" fill="none" strokeWidth="3">
            <path d="M12 4l-6 8 6 8"/>
             </svg>
           </button>
        <button
          onClick={() => scroll("right")}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white shadow-md rounded-full p-2 hover:bg-blue-600 hover:text-white z-10"
        >
           <svg width="18" height="22" stroke="currentColor" fill="none" strokeWidth="3">
             <path d="M8 4l6 8-6 8"/>
             </svg>
        </button>

        <div
          ref={sliderRef}
          className="flex overflow-x-auto gap-6 px-6 scroll-smooth no-scrollbar"
        >
          {properties.map((property) => (
            <Link
              key={property.id}
              to={`/property/${property.id}`}
              className="min-w-[280px] bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-48 object-cover"
                loading="lazy"
                onError={(e) =>
                  (e.target.src =
                    "")
                }
              />
              <div className="p-4">
                <h3 className="font-semibold text-lg">{property.title}</h3>
                <p className="text-gray-500">{property.location}</p>
                <p className="text-blue-600 font-bold mt-2">{property.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PropertySlider;
