"use client"
import React, { useState, useEffect } from "react";
import {  CheckCircle, CloudUpload, Download } from "lucide-react";
import Sparkles from "./Sparkles";

// Define step type for better type safety
type Step = {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  hasArrow?: boolean;
};

const ProcessSteps: React.FC = () => {
  // State to track which step is currently active in the animation sequence
  const [activeStep, setActiveStep] = useState<number>(0);

  // Define steps in a structured way for better scalability
  const steps: Step[] = [
    {
      id: 1,
      title: "Upload Statement",
      description:
        "Simply drag and drop your PDF bank statement or browse to select it. Password-protected PDFs are fully supported.",
      icon: <CloudUpload className="h-6 w-6" />,
      hasArrow: true,
    },
    {
      id: 2,
      title: "AI Processing",
      description:
        "Our AI engine identifies and extracts all transaction data from your statement in real-time.",
      icon: <Sparkles />,
      hasArrow: true,
    },
    {
      id: 3,
      title: "Download Excel File",
      description:
        "Get your perfectly formatted Excel file ready for analysis and import.",
      icon: <Download className="h-6 w-6" />,
    },
  ];

  // Animation loop
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prevStep) => (prevStep + 1) % 4); // 0 = none, 1-3 = steps
    }, 2000); // Change active step every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 px-6 md:mt-20">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">How It Works</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Convert your bank statements to Excel in three simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.id} className="relative flex">
              <div
                className={`
                bg-white p-8 rounded-xl shadow-sm border 
                ${
                  activeStep === step.id ? "border-primary" : "border-gray-100"
                } 
                h-full w-full flex flex-col
                transition-all duration-300
              `}
              >
                <div
                  className={`
                  h-12 w-12 
                  ${
                    activeStep === step.id
                      ? "bg-primary text-white"
                      : "bg-primary/10 text-primary"
                  } 
                  rounded-full flex items-center justify-center mb-6 
                  transition-colors duration-300
                `}
                >
                  <div
                    className={
                      activeStep === step.id && step.id === 1
                        ? "animate-bounce"
                        : activeStep === step.id && step.id === 2
                        ? "animate-spin"
                        : activeStep === step.id && step.id === 3
                        ? "animate-bounce"
                        : ""
                    }
                  >
                    {step.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-gray-600 flex-grow">{step.description}</p>
                {activeStep === step.id && (
                  <div className="mt-4 h-1 bg-gray-100 rounded overflow-hidden">
                    <div
                      className={`bg-primary h-full ${
                        step.id === 3 ? "animate-complete" : "animate-progress"
                      }`}
                    ></div>
                  </div>
                )}
              </div>

              {step.hasArrow && (
                <div className="hidden md:flex absolute top-1/2 -right-4 z-10">
                  {/* <ArrowRight
                    className={`
                      h-8 w-8 
                      ${
                        activeStep === step.id
                          ? "text-primary animate-pulse"
                          : "text-gray-300"
                      } 
                      transition-colors duration-300 transform -translate-y-1/2
                    `}
                  /> */}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm">
            <CheckCircle className="h-4 w-4 mr-2" />
            <span>
              No software installation required. Works in your browser!
            </span>
          </div>
        </div>
      </div>

      {/* Add the required animations to the global style */}
      <style jsx global>{`
        @keyframes progress {
          0% {
            width: 0%;
          }
          90% {
            width: 90%;
          }
          100% {
            width: 100%;
          }
        }

        @keyframes complete {
          0% {
            width: 0%;
          }
          100% {
            width: 100%;
          }
        }

        .animate-progress {
          animation: progress 1.8s ease-in-out;
        }

        .animate-complete {
          animation: complete 0.5s ease-out;
        }
      `}</style>
    </section>
  );
};

export default ProcessSteps;
