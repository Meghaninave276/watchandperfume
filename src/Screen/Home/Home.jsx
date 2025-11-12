import React, { useEffect, useState } from "react";
import Hero from "../../components/Hero/Hero";
import Navbar from "../../components/Navbar/Navbar";
import Watch from "../../components/Watch/Watch";
import Perfume from "../../components/Perfume/Perfume";
import About from "../../components/About/About";
import Contact from "../../components/Contact/Contact";
import { useDispatch, useSelector } from "react-redux";
import { fetchWatch, fetchPerfs } from "../../Slices/wpSlice";
import Frontp from "../../Frontp/Frontp";
import Footer from "../../components/Footer/Footer";

export default function Home() {
  const dispatch = useDispatch();

  // ✅ Access Redux state
  const { watch, perfs, isLoading, error } = useSelector((state) => state.wp);

  // ✅ Local search & filter state
  const [searchTerm, setSearchTerm] = useState("");
  const [priceFilter, setPriceFilter] = useState("All");

  // ✅ Fetch data when component mounts
  useEffect(() => {
    dispatch(fetchWatch());
    dispatch(fetchPerfs());
  }, [dispatch]);

  // ✅ Filter Logic (shared for both lists)
  const filterItems = (items) => {
    return items.filter((item) => {
      const matchSearch =
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase());

      let matchPrice = true;
      const price = Number(item.price);

      if (priceFilter === "0-50") matchPrice = price >= 0 && price <= 50;
      else if (priceFilter === "50-100") matchPrice = price > 50 && price <= 100;
      else if (priceFilter === "100+") matchPrice = price > 100;

      return matchSearch && matchPrice;
    });
  };

  const filteredWatches = filterItems(watch);
  const filteredPerfumes = filterItems(perfs);

  if (isLoading) {
    return <h3 className="text-center text-white mt-5">Loading products...</h3>;
  }

  if (error) {
    return (
      <h3 className="text-center text-danger mt-5">
        Error loading data: {error}
      </h3>
    );
  }

  return (
    <div>

      {/* ✅ Pass filtering callbacks to Navbar */}
      <Navbar onSearch={setSearchTerm} onPriceFilter={setPriceFilter} />

      <Hero />
      <Watch watchs={filteredWatches} />
      <Perfume perfs={filteredPerfumes} />
      <About />
      <Contact />
      <Footer/>
    </div>
  );
}
