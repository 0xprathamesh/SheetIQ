"use client";
import React, { useState } from "react";
import { AlertCircle, Mail, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const DevelopmentAlert = () => {
  const [isVisible, setIsVisible] = useState(true);

  const handleDismiss = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-primary/95 text-white shadow-lg">
      <div className="container max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
              <span className="font-medium">🚧 Product Under Development</span>
              <span className="hidden sm:inline">•</span>
              <span className="text-sm opacity-90">
                Currently invite-only. Login and payment features coming soon.
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="mailto:0xprathamesh@engiedge.com"
              className="hidden sm:flex items-center gap-2 text-sm hover:opacity-80 transition-opacity"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Us</span>
            </a>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/10"
              onClick={handleDismiss}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DevelopmentAlert;
