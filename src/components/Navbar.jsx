import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        
        <Link to="/" className="text-2xl font-bold text-blue-600">
           MyProperty
        </Link>

      
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="hover:text-blue-500">Home</Link>
          <Link to="/buy" className="hover:text-blue-500">Buy</Link>
          <Link to="/rent" className="hover:text-blue-500">Rent</Link>
          <Link to="/sell" className="hover:text-blue-500">Sell</Link>
        </div>


          <div className="bg-blue-300 px-4 py-2 rounded">
            <Link 
           to="/post" 
                 className="font-medium relative inline-block transition-all duration-300 hover:-translate-y-1 hover:text-blue-500"
                   >
  Post Property
</Link>

            </div> 
    
        {/* <div className="md:block">
          <input
            type="text"
            placeholder="Search location or property..."
            className="border rounded-md px-3 py-1 focus:outline-none"
          />
        </div> */}

      
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="block  md:hidden text-2xl text-blue-600"
        >
          ☰
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="flex flex-col p-4 space-y-3">
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/buy" onClick={() => setMenuOpen(false)}>Buy</Link>
            <Link to="/rent" onClick={() => setMenuOpen(false)}>Rent</Link>
            <Link to="/sell" onClick={() => setMenuOpen(false)}>Sell</Link>
            <Link to="/post" onClick={() => setMenuOpen(false)}>Post Property</Link>
          </div>
        </div>
      )}
    </nav>
  );
}

