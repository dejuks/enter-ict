"use client";

import {
  Code2,
  Database,
  Network,
  Smartphone,
  ShieldCheck,
  Cloud,
  Sprout,
  Package,
  Globe2,
  Ship,
  BarChart3,
} from "lucide-react";

const projects = [
  // ================= ICT PROJECTS =================
  {
    title: "Enterprise Software Systems",
    description:
      "Custom-built enterprise platforms that digitize business operations, automate workflows, and improve organizational efficiency.",
    icon: Code2,
    color: "from-blue-600 to-cyan-500",
    category: "ICT Project",
  },
  {
    title: "ERP Digital Transformation Platform",
    description:
      "Integrated ERP system connecting finance, HR, procurement, inventory, and reporting in real-time dashboards.",
    icon: Database,
    color: "from-indigo-600 to-blue-500",
    category: "ICT Project",
  },
  {
    title: "Secure Network Infrastructure Deployment",
    description:
      "Designed and implemented secure enterprise network systems for organizations with high reliability and performance.",
    icon: Network,
    color: "from-sky-600 to-blue-500",
    category: "ICT Project",
  },
  {
    title: "Mobile & Web Application Ecosystem",
    description:
      "Cross-platform applications for service delivery, customer engagement, and business process automation.",
    icon: Smartphone,
    color: "from-purple-600 to-indigo-500",
    category: "ICT Project",
  },
  {
    title: "Cybersecurity Protection System",
    description:
      "Enterprise-level cybersecurity monitoring, threat detection, and risk prevention systems.",
    icon: ShieldCheck,
    color: "from-red-600 to-orange-500",
    category: "ICT Project",
  },
  {
    title: "Cloud Infrastructure Solutions",
    description:
      "Cloud migration, hosting, backup, and scalable infrastructure for digital enterprises.",
    icon: Cloud,
    color: "from-cyan-600 to-sky-500",
    category: "ICT Project",
  },

  // ================= AGRI TRACEABILITY PROJECTS =================
  {
    title: "Farmer Digital Registration System",
    description:
      "Digital onboarding system for farmers with unique ID, location mapping, and production history tracking.",
    icon: Sprout,
    color: "from-green-600 to-emerald-500",
    category: "Agriculture Project",
  },
  {
    title: "Crop Production Monitoring System",
    description:
      "Real-time tracking of crop growth stages from planting to harvest for quality assurance and yield prediction.",
    icon: BarChart3,
    color: "from-lime-600 to-green-500",
    category: "Agriculture Project",
  },
  {
    title: "Warehouse & Inventory Tracking System",
    description:
      "Digital tracking of stored agricultural products with batch management and quality control systems.",
    icon: Package,
    color: "from-orange-600 to-yellow-500",
    category: "Agriculture Project",
  },
  {
    title: "Agricultural Export Management Platform",
    description:
      "End-to-end export management system handling documentation, logistics, compliance, and shipment tracking.",
    icon: Globe2,
    color: "from-blue-600 to-cyan-500",
    category: "Agriculture Project",
  },
  {
    title: "International Trade & Logistics System",
    description:
      "Integrated system for managing global trade routes, shipping schedules, and supply chain operations.",
    icon: Ship,
    color: "from-emerald-600 to-teal-500",
    category: "Agriculture Project",
  },
];

export default function Projects() {
  return (
    <section className="py-28 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 blur-3xl rounded-full opacity-40" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-green-100 blur-3xl rounded-full opacity-40" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* HEADER */}
        <div className="text-center mb-20">
          <span className="px-5 py-2 rounded-full bg-blue-100 text-blue-700 font-medium">
            Our Projects Portfolio
          </span>

          <h2 className="text-5xl md:text-6xl font-bold mt-6">
            ICT Systems &
            <span className="text-green-600">
              {" "}Agricultural Innovation
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-lg text-gray-600 leading-relaxed">
            ENTER ICT Solution and Trading PLC delivers advanced digital systems
            that integrate technology and agriculture. Our projects support full
            traceability from farmer level to international export markets.
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {projects.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl bg-white border border-gray-100 p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500"
              >

                {/* Top Gradient */}
                <div
                  className={`absolute top-0 left-0 h-2 w-full bg-gradient-to-r ${item.color}`}
                />

                {/* Category */}
                <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                  {item.category}
                </span>

                {/* Icon */}
                <div
                  className={`mt-6 h-20 w-20 rounded-2xl bg-gradient-to-r ${item.color} flex items-center justify-center text-white shadow-xl`}
                >
                  <Icon size={38} />
                </div>

                {/* Title */}
                <h3 className="mt-8 text-2xl font-bold text-gray-900">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-gray-600 leading-relaxed">
                  {item.description}
                </p>

                {/* Footer */}
                <div className="mt-8 flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    Project Module
                  </span>

                  <button className="font-semibold text-blue-600 group-hover:translate-x-2 transition">
                    View Details →
                  </button>
                </div>

                {/* Glow */}
                <div
                  className={`absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-gradient-to-r ${item.color} opacity-0 blur-3xl group-hover:opacity-20 transition duration-700`}
                />
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}