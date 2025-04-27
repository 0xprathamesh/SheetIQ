import React from "react";
const Data = [
  { src: "/assets/sbi.png", key: "sbi", alt: "SBI" },
  { src: "/assets/bob.png", key: "bob", alt: "Bank of Baroda" },
  { src: "/assets/indusind.jpg", key: "indusind", alt: "Indusind" },
  {
    src: "/assets/bankofamerica.jpeg",
    key: "bankofamerica",
    alt: "bankofamerica",
  },
  { src: "/assets/barclays.png", key: "barclays", alt: "barclays" },
];

const BankLogos = () => {
  return (
    <section className="py-10 bg-gray-50">
      <div className="text-center mb-8">
        <p className="text-sm font-medium text-gray-500 uppercase tracking-wide w-full">
          Supporting Statements From 1000+ Banks Worldwide
        </p>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
        {/* Since we don't have actual bank logos, we'll create placeholder elements */}
        {Data.map((bank) => (
          <div
            key={bank.key}
            className=" bg-white rounded-md shadow-sm flex items-center justify-center"
          >
            <img
              src={bank.src}
              alt={bank.alt}
              className="h-8 w-full bg-gray-200 rounded animate-pulse-slow"
            ></img>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BankLogos;
