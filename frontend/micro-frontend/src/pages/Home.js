import React from "react";
import { useLocation } from "react-router-dom";
import Header from "../components/Header";
import Banner from "../components/Banner";
import ProductGrid from "../components/ProductGrid";
import Footer from "../components/Footer";

export default function Home() {
  const query = new URLSearchParams(useLocation().search).get("search");

  return (
    <div>
      <Header />
       <div style={{ height: "25px" }}></div>
      <Banner />
      <ProductGrid searchQuery={query} />   {/* ⬅ IMPORTANT */}
      <Footer />
    </div>
  );
}
