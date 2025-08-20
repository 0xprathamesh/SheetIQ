import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, Lock } from "lucide-react";
import Link from "next/link";
import Image from "next/image";


const Hero = () => {
  return (
    <section className="py-16 md:py-24 px-6 md:mt-20">
      <div className="container max-w-7xl">
        <div className="flex flex-col-reverse md:flex-row items-center gap-10 md:gap-16">
          <div className="w-full md:w-1/2 space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Convert Bank Statements to{" "}
              <span className="text-primary">Excel</span> in Seconds
            </h1>
            <p className="text-lg text-gray-700">
              Easily convert PDF bank statements from 1000s of banks worldwide
              into clean, organized Excel format with our AI-powered tool.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="gap-2">
                <FileText className="h-5 w-5" />
                <span>Start Converting</span>
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            
              <Button variant="outline" size="lg" className="gap-2 flex itmes-center">
              <Link href="#pricing" className="flex gap-2 ">
                <Lock className="h-5 w-5" />

                <span >View Pricing</span>
              </Link>
              </Button>
              
            </div>
            <div className="flex items-center pt-2 text-sm text-gray-500">
              <Lock className="h-4 w-4 mr-2 text-secondary" />
              <span>
                Your data stays private. Bank statements are never stored.
              </span>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <div className="relative">
              <div className="bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-2xl p-8 shadow-lg animate-float">
                <Image
                  src="/hero_img.png"
                  alt="Bank statement to Excel conversion"
                  className="w-full h-auto rounded-lg shadow-md "
                  width={500}
                  height={500}
                />
                <div className="absolute -bottom-4 -right-4 bg-secondary text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg">
                  100% Accurate Conversion
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
