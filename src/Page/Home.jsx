import React from "react";
import HeroSection from "../Component/HeroSection";
import Categories from "../Component/Categories";
import BestSellers from "../Component/BestSellers";
import FlashSale from "../Component/FlashSale";

function Home() {
  return (
    <>
      <HeroSection />
      <Categories />
      <BestSellers />
      <FlashSale />
   
    </>
  );
}

export default Home;