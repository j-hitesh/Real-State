import React from "react";

export default function PropertyCard({ property }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
      <img src={property.img} alt={property.title} className="h-48 w-full object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{property.title}</h3>
        <p className="text-slate-600">{property.location}</p>
        <p className="text-indigo-600 font-semibold mt-2">₹{property.price.toLocaleString()}</p>
      </div>
    </div>
  );
}
