import React from "react";

// import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BankLogos from "@/components/BankLogos";
import FeaturesSection from "@/components/Features";
import ProcessSteps from "@/components/ProcessSteps";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
// import Footer from "@/components/Footer";
import DevelopmentAlert from "@/components/DevelopmentAlert";

const page = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* <Header /> */}
     
      <main className="container max-w-7xl mx-auto px-4 py-8 flex flex-col items-center flex-grow">
      <DevelopmentAlert />
        <Hero />
      </main>
      <BankLogos />
      <main className="container max-w-7xl mx-auto px-4 py-8 flex flex-col items-center flex-grow">
        <FeaturesSection />
        <ProcessSteps />
      </main>
      <Pricing />
      {/* <main className="container max-w-7xl mx-auto px-4 py-8 flex flex-col items-center flex-grow">
        <FAQ />
      </main> */}
      <FAQ />
      <CTASection />
      {/* <Footer /> */}
    </div>
  );
};

export default page;
