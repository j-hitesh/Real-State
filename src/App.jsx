import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Pages/Home";
import Buy from "./components/Pages/Buy";
import Rent from "./components/Pages/Rent";
import Sell from "./components/Pages/Sell";
import PostProperty from "./components/Pages/PostProperty";
import PropertyDetails from "./components/Pages/PropertyDetails";
import PropertySlider from "./components/PropertySlider";
import { useProperties } from "./context/PropertyContext";

export default function App() {
  const { properties } = useProperties();

  // safe defaults
  const allProperties = properties ?? [];

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              {allProperties.length > 0 && (
                <PropertySlider title="All Properties" properties={allProperties} />
              )}
            </>
          }
        />
        <Route
          path="/buy"
          element={<Buy properties={allProperties.filter((p) => p.type === "sell")} />}
        />
        <Route
          path="/rent"
          element={<Rent properties={allProperties.filter((p) => p.type === "rent")} />}
        />
        <Route
          path="/sell"
          element={<Sell properties={allProperties.filter((p) => p.type === "sell")} />}
        />
        <Route path="/property/:id" element={<PropertyDetails />} />
        <Route path="/post" element={<PostProperty />} />
      </Routes>
    </BrowserRouter>
  );
}
