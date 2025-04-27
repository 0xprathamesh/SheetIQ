"use client";

import { BarChart2, User, FileText } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";

export const nav_links = [
  { href: "#features", key: "features", label: "Features" },
  { href: "#pricing", key: "pricing", label: "Pricing" },
  { href: "#faq", key: "faq", label: "FAQ" },
];

const Header = () => {
  return (
    <div className=" fixed top-0 left-0 right-0 z-50 bg-white border-b shadow-sm">
      <div className="container max-w-[1400px] mx-auto px-2 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 ">
            <BarChart2 className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl">Statify</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            {nav_links.map((link) => (
              <Link
                href={link.href}
                key={link.key}
                className="text-sm leading-5 font-medium hover:text-[#0159b2] transition-colors"
              >
                {" "}
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              className="hidden md:flex items-center gap-2"
            >
              <User className="h-4 w-4" />
              <span>Login</span>
            </Button>
            <Button
              size="sm"
              className="flex items-center gap-2 bg-sky-700 hover:bg-sky-600 "
            >
              <FileText className="h-4 w-4" />
              <span>Try Free</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
