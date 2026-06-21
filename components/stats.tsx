"use client";

import {
  Briefcase,
  Users,
  Globe,
  TrendingUp,
  Sprout,
  Package,
} from "lucide-react";

const stats = [
  {
    label: "Projects Delivered",
    value: "11+",
    icon: Briefcase,
    color: "from-blue-500 to-cyan-500",
  },
  {
    label: "Active Clients",
    value: "50+",
    icon: Users,
    color: "from-purple-500 to-indigo-500",
  },
  {
    label: "Tons Traded (Agriculture)",
    value: "5000+",
    icon: Package,
    color: "from-green-500 to-emerald-500",
  },
  {
    label: "Countries Reached",
    value: "15+",
    icon: Globe,
    color: "from-orange-500 to-yellow-500",
  },
  {
    label: "Farmers Connected",
    value: "1200+",
    icon: Sprout,
    color: "from-lime-500 to-green-600",
  },
  {
    label: "Business Growth Rate",
    value: "98%",
    icon: TrendingUp,
    color: "from-pink-500 to-rose-500",
  },
];

export default function Stats() {
  return (
    <section className="relative py-28 bg-white text-gray-900 overflow-hidden">

      {/* Soft background glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 blur-3xl rounded-full opacity-40" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-green-100 blur-3xl rounded-full opacity-40" />

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">

        {/* Header */}
        <h2 className="text-4xl md:text-5xl font-bold">
          Our Impact in
          <span className="text-green-600"> Numbers</span>
        </h2>

        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
          Driving innovation in ICT solutions and agricultural traceability,
          connecting farmers, businesses, and global markets.
        </p>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="group relative rounded-3xl p-8 bg-white border border-gray-100 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >

                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-r ${item.color} mb-5 shadow-lg`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Value */}
                <h3 className="text-4xl font-bold text-gray-900">
                  {item.value}
                </h3>

                {/* Label */}
                <p className="text-gray-500 mt-2">
                  {item.label}
                </p>

                {/* Hover glow */}
                <div
                  className={`absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-r ${item.color} blur-3xl opacity-0 group-hover:opacity-10 transition`}
                />
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}