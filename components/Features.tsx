"use client";

import {
  Zap,
  PieChart,
  Users,
  Lock,
  TrendingUp,
  LucideIcon,
} from "lucide-react";
import { MdOutlineQueryStats  } from "react-icons/md";
import { IconType } from "react-icons";
interface FeatureCardProps {
  icon: IconType | LucideIcon;
  title: string;
  description: string;
}

const FeatureCard = ({ icon: Icon, title, description }: FeatureCardProps) => {
  return (
    <div className="flex flex-col items-start p-6 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="p-3 mb-4 rounded-lg bg-sky-50">
        <Icon className="h-6 w-6 text-sky-700" />
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
};

const FeaturesSection = () => {
  const features = [
    {
      icon: MdOutlineQueryStats,
      title: "Interactive Dashboards",
      description:
        "Create customizable dashboards with drag-and-drop widgets to visualize your data exactly how you need it.",
    },
    {
      icon: Zap,
      title: "Real-time Analytics",
      description:
        "Monitor performance metrics in real-time with automatic updates and instant notifications on important changes.",
    },
    {
      icon: PieChart,
      title: "Advanced Reporting",
      description:
        "Generate comprehensive reports with just a few clicks and schedule automated delivery to stakeholders.",
    },
    {
      icon: Users,
      title: "User Behavior Tracking",
      description:
        "Understand exactly how users interact with your platform through detailed behavior analysis and heatmaps.",
    },
    {
      icon: Lock,
      title: "Data Security",
      description:
        "Enterprise-grade security with end-to-end encryption and compliance with major data protection regulations.",
    },
    {
      icon: TrendingUp,
      title: "Predictive Insights",
      description:
        "Leverage AI-powered predictions to anticipate trends and make data-driven decisions for your business.",
    },
  ];

  return (
    <section id="features" className="py-16 px-6 md:mt-20">
      <div className="container max-w-7xl ">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Powerful Analytics Features
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Everything you need to understand your data and grow your business
            with actionable insights.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="px-8 py-3 bg-sky-700 hover:bg-sky-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2 mx-auto">
            <Zap className="h-4 w-4" />
            Explore All Features
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
