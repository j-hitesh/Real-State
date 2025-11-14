
import { Link } from "react-router-dom";

export default function HomePromotion() {
  return (
    <div className="max-w-7xl mx-auto px-6 pt-10 pb-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        <div className="bg-green-50 rounded-3xl flex justify-center items-center">
          <img
            src="https://static.99acres.com/universalapp/img/hp_ppf_widget.png"
            alt="Promotion"
            className="w-full max-w-md object-contain drop-shadow-lg"
          />
        </div>

        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
            Sell or rent faster at the <br /> right price!
          </h2>

          <p className="text-gray-600 mt-3 text-lg">
            List your property now
          </p>

          <Link
            to="/post"
            className="inline-block mt-6 bg-blue-600 text-white text-lg px-8 py-3 rounded-xl shadow hover:bg-blue-700 hover:scale-105 transition-all"
          >
            Post Property, It’s FREE
          </Link>

          <div className="flex items-center gap-2 mt-4 text-gray-700 hover:text-green-600 transition">
            <span>Post via</span>
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
              alt="whatsapp"
              className="w-5 h-5"
            />
            <a href="#" className="font-semibold">Whatsapp →</a>
          </div>
        </div>
      </div>
    </div>
  );
}
