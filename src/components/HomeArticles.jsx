

export function HomeArticles() {
  const articles = [
    {
      id: 1,
      title: "Why do flat prices in the same locality vary?",
      date: "Oct 16, 2025",
      image: "https://images.unsplash.com/photo-1501183638710-841dd1904471", 
    },
    {
      id: 2,
      title: "How electricity bill cost is rising?",
      date: "Sep 16, 2025",
      image: "https://images.unsplash.com/photo-1502005097973-6a7082348e28",
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 pb-20">
      <h2 className="text-3xl font-bold mb-6">Articles and guides for property owners</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((a) => (
          <div key={a.id} className="bg-white rounded-2xl shadow p-5 flex gap-4 hover:shadow-lg transition">
            <img src={a.image} alt={a.title} className="w-32 h-24 object-cover rounded-lg" />
            <div>
              <h3 className="text-lg font-semibold">{a.title}</h3>
              <p className="text-gray-500 text-sm">{a.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Footer.jsx
import React from "react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        <div>
          <h3 className="text-xl font-semibold mb-3 text-white">RealEstate</h3>
          <p>Your trusted property partner in buying, selling, and renting.</p>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-3 text-white">Quick Links</h4>
          <ul className="space-y-2">
            <li><a href="/buy" className="hover:text-white">Buy Property</a></li>
            <li><a href="/rent" className="hover:text-white">Rent Property</a></li>
            <li><a href="/sell" className="hover:text-white">Sell Property</a></li>
            <li><a href="/post" className="hover:text-white">Post Property</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-3 text-white">Support</h4>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Help Center</a></li>
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-3 text-white">Contact Us</h4>
          <p>Email: support@realestate.com</p>
          <p>Phone: +91 98765 43210</p>
          <div className="flex gap-4 mt-3">
            <a href="#" className="hover:text-white text-xl"></a>
            <a href="#" className="hover:text-white text-xl"></a>
            <a href="#" className="hover:text-white text-xl"></a>
          </div>
        </div>

      </div>

      <div className="text-center text-gray-500 mt-10 text-sm">© 2025 RealEstate. All rights reserved.</div>
    </footer>
  );
}

// Usage Example in Home.jsx:
// import HomePromotion from "../HomePromotion";
// import { HomeArticles } from "../HomeArticles";
// import { Footer } from "../Footer";
// <HomePromotion />
// <HomeArticles />
// <Footer />
