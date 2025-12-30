import React from "react";
import Navbar from "../component/navbar";
import AiBenefits from "../component/aiBenefits";
import AiTypes from "../component/aiTypes";
import HeroSection from "../component/heroSection";
import Contact from "../component/contact";
import Footer from "../component/footer";

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AiTypes />
        <AiBenefits />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default Home;
