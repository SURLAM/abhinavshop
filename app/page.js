import React from "react";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import ProductGrid from "./components/ProductGrid";
const page = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <ProductGrid />
      
    </div>
  );
};

export default page;
