import React from "react";
import { useProperties } from "../../context/PropertyContext";
import { Link } from "react-router-dom";

export default function Sell() {
  const { properties } = useProperties();

  // filter only sell type
  const sellList = properties.filter((p) => p.type === "sell");

  return (
    <div className="max-w-6xl mx-auto p-6">
      
      <h2 className="text-2xl font-semibold mb-6">Sell Properties</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {sellList.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl border hover:border-blue-500 transition"
          >
            <div className="w-full h-48 bg-gray-100 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/fallback.jpg"; // PUBLIC folder
                }}
              />
            </div>

            <div className="p-4">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-gray-600">{item.location}</p>

              <p className="text-blue-600 text-xl font-bold mt-2">
                {item.price}
              </p>

              <Link
                to={`/property/${item.id}`}
                className="inline-block mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>

      {sellList.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          No properties available for selling.
        </p>
      )}
    </div>
  );
}
