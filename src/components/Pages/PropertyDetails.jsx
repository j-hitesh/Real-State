import React from "react";
import { useParams, Link } from "react-router-dom";
import { useProperties } from "../../context/PropertyContext";

export default function PropertyDetails() {
  const { id } = useParams();
  const { properties } = useProperties();

  // If properties are not ready yet
  if (!properties) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">Loading property details…</p>
      </div>
    );
  }

  // find by id (string/number safe)
  const property = properties.find((p) => String(p.id) === String(id));

  if (!property) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold">Property Not Found</h2>
        <Link to="/" className="text-blue-600 mt-4 inline-block">
          Go Home
        </Link>
      </div>
    );
  }

  const imageUrl = property.image || property.img || "/assets/fallback.jpg";

  return (
    <div className="max-w-4xl mx-auto py-10 px-6 mt-20">
      <img
        src={imageUrl}
        alt={property.title}
        className="w-full h-80 object-cover rounded-xl shadow-md mb-6"
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = "/assets/fallback.jpg";
        }}
      />

      <h2 className="text-3xl font-bold mb-2">{property.title}</h2>
      <p className="text-gray-600 text-lg mb-4">{property.location}</p>
      <p className="text-2xl font-semibold text-blue-600 mb-6">
        {property.price}
      </p>

      <p className="text-gray-700 leading-relaxed mb-6">
        {property.description ||
          `This beautiful property is located in the heart of ${property.location}. It offers premium amenities, spacious rooms, and easy access to nearby schools, hospitals, and shopping centers.`}
      </p>

      <div className="flex gap-3">
        <a
          href={`tel:${property.contact || ""}`}
          className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
        >
          Call Owner
        </a>

        <Link
          to="/"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Back to Properties
        </Link>
      </div>
    </div>
  );
}
