import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "How accurate is the data extraction?",
      answer:
        "Our AI technology achieves over 99% accuracy in extracting transaction data from bank statements. The system is continually learning and improving based on thousands of different statement formats.",
    },
    {
      question: "Is my financial data secure?",
      answer:
        "Absolutely. We prioritize your privacy and security. Your bank statements are processed locally in your browser and are never stored on our servers. We use end-to-end encryption for all data transmission.",
    },
    {
      question: "Which banks are supported?",
      answer:
        "We support over 1,000 banks worldwide including major institutions like Chase, Bank of America, Wells Fargo, Citibank, HSBC, Barclays, Deutsche Bank, and many more. Our system can also handle statements from smaller regional banks.",
    },
    {
      question: "What formats can I export to?",
      answer:
        "The free plan supports Excel (.xlsx) exports. Premium plans additionally support CSV, QuickBooks, Xero, and other accounting software formats.",
    },
    {
      question: "How many statements can I convert?",
      answer:
        "Free users can convert 1 statement per day. Our Standard plan allows 50 conversions per month, while our Premium plan offers unlimited conversions.",
    },
    {
      question: "Can I convert password-protected PDFs?",
      answer:
        "Yes, but you'll need to remove the password protection from your PDF before uploading it to our service.",
    },
    {
      question: "How do I cancel my subscription?",
      answer:
        "You can cancel your subscription anytime from your account settings. Once canceled, you'll continue to have access to your plan until the end of your billing period.",
    },
  ];

  return (
    <section id="faq" className="py-16 px-6">
      <div className="container max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Everything you need to know about our bank statement converter
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-b border-gray-200 w-full"
              >
                <AccordionTrigger className="text-left py-4 hover:no-underline w-full">
                  <span className="font-medium w-full">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 pb-4 w-full">
                  <div className="w-full">{faq.answer}</div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-600">
            Still have questions?{" "}
            <a href="#" className="text-primary font-medium hover:underline">
              Contact our support team
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
