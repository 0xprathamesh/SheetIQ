import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Phone } from 'lucide-react';

import Link from 'next/link';


const CTASection = () => {
  return (
    <section className="py-16 md:py-24 px-6 md:mt-20 bg-gradient-to-r from-primary to-secondary text-white">
      <div className="container max-w-7xl text-center mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Ready to Simplify Your Financial Data?
        </h2>
        <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
          Join thousands of users who save hours every month with our bank statement converter.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/login">
          <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-gray-100 cursor-pointer" >
          
            <span>Start Converting Now</span>
            <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
          <Link href="/contact">  
          <Button size="lg" variant="outline" className="border-white  hover:bg-transparent hover:text-white text-black">
              <span>Contact Sales</span>
              <Phone
              className="h-4 w-4 ml-2"
              />
          </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTASection;