"use client";

import {
  Zap,
  PieChart,
  Users,
  Lock,
  TrendingUp,
  LucideIcon,
} from "lucide-react";
import { MdOutlineQueryStats } from "react-icons/md";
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
      icon: Lock,
      title: "Security & Privacy",
      description:
        "TLS 1.2+ in transit and industry‑standard encryption at rest. We never sell your data and follow privacy‑first practices.",
    },
    {
      icon: MdOutlineQueryStats,
      title: "High Accuracy",
      description:
        "Purpose‑built parsing for bank statements with row‑level normalization and totals reconciliation for trustworthy outputs.",
    },
    {
      icon: Zap,
      title: "Fast Conversions",
      description:
        "Convert typical statements to clean Excel in seconds. Built for throughput so your team isn’t waiting on files.",
    },
    {
      icon: Users,
      title: "Wide Support",
      description:
        "Works with statements from major banks and exports tidy XLSX/CSV that fit right into your spreadsheets and workflows.",
    },
    {
      icon: PieChart,
      title: "Spend Analyzer (Soon)",
      description:
        "Auto‑categorize spend with reports and suggestions to help you spot trends and outliers. Coming soon.",
    },
    {
      icon: TrendingUp,
      title: "Clear Usage",
      description:
        "Fair daily/monthly page limits per plan with real‑time tracking, so you always know what’s remaining.",
    },
  ];

  return (
    <section id="features" className="py-16 px-6 md:mt-20">
      <div className="container max-w-7xl ">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Built for accuracy, speed, and privacy
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Real features teams rely on to convert bank statements into
            analysis‑ready spreadsheets with confidence.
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
