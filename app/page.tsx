import React from "react";

import Header from "@/components/Header";
// import Hero from "@/components/Hero";
import BankLogos from "@/components/BankLogos";
import FeaturesSection from "@/components/Features";

const page = () => {
  return (
    <div className=" ">
      <Header />

      <main className="container mx-auto px-4 py-8 flex flex-col items-center flex-grow">
        {/* <Hero /> */}
      </main>
      <BankLogos />
      <main className="container mx-auto px-4 py-8 flex flex-col items-center flex-grow">
        <FeaturesSection />
      </main>
      <footer className="w-full"></footer>
    </div>
  );
};

export default page;
