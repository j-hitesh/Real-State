
import { Link } from "react-router-dom";

export default function CommercialSection() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Choose from a wide variety of <br /> commercial properties
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        <div className="bg-gray-100 rounded-3xl p-10 shadow-md hover:shadow-xl transition relative overflow-hidden">
          <h4 className="uppercase text-gray-600 font-semibold">
            Buy for Commercial Use
          </h4>

          <h3 className="text-3xl font-bold mt-3 mb-4">
            Buy a Commercial <br /> property
          </h3>

          <p className="text-gray-600 max-w-md mb-6">
            Explore from Office Spaces, Co-working spaces,
            Retail Shops, Land, Factories and more
          </p>

          <Link
            to="/buy"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Explore Buying Commercial
          </Link>

          
        </div>

        <div className="bg-orange-50 rounded-3xl p-10 shadow-md hover:shadow-xl transition relative overflow-hidden">
          <h4 className="uppercase text-gray-600 font-semibold">
            Lease for Commercial Use
          </h4>

          <h3 className="text-3xl font-bold mt-3 mb-4">
            Lease a Commercial <br /> property
          </h3>

          <p className="text-gray-600 max-w-md mb-6">
            Explore from Office Spaces, Co-working spaces,
            Retail Shops, Land, Factories and more
          </p>

          <Link
            to="/rent"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Explore Leasing Commercial
          </Link>

        </div>
         
      </div>
    </div>
  );
}
