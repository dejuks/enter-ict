"use client";

import {
  Code2,
  Database,
  Network,
  Smartphone,
  ShieldCheck,
  Cloud,
  Leaf,
  Sprout,
  Package,
  Globe2,
  Ship,
  BarChart3,
} from "lucide-react";

const services = [
  // ================= ICT =================
  {
    title: "Software Development",
    description:
      "Custom web apps, ERP systems, and scalable enterprise solutions built for modern businesses.",
    icon: Code2,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "ERP Systems",
    description:
      "Integrated systems for finance, HR, inventory, and operations management.",
    icon: Database,
    color: "from-indigo-500 to-blue-500",
  },
  {
    title: "Networking Solutions",
    description:
      "Secure network setup, infrastructure design, and enterprise connectivity solutions.",
    icon: Network,
    color: "from-sky-500 to-blue-500",
  },
  {
    title: "Mobile Applications",
    description:
      "Android & iOS apps designed for performance, usability, and business growth.",
    icon: Smartphone,
    color: "from-purple-500 to-indigo-500",
  },
  {
    title: "Cyber Security",
    description:
      "Security audits, threat protection, monitoring, and enterprise-grade defense systems.",
    icon: ShieldCheck,
    color: "from-red-500 to-orange-500",
  },
  {
    title: "Cloud Computing",
    description:
      "Cloud hosting, migration, backup, and scalable infrastructure services.",
    icon: Cloud,
    color: "from-cyan-500 to-sky-500",
  },

  // ================= AGRI TRACEABILITY =================
  {
    title: "Farmer Digital Registration",
    description:
      "Register farmers with digital ID and geolocation for full supply chain traceability.",
    icon: Sprout,
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Crop Monitoring System",
    description:
      "Track crop progress from planting to harvest using digital farm records.",
    icon: Leaf,
    color: "from-lime-500 to-green-500",
  },
  {
    title: "Quality Grading System",
    description:
      "Ensure export standards through digital inspection and grading systems.",
    icon: BarChart3,
    color: "from-yellow-500 to-amber-500",
  },
  {
    title: "Warehouse Tracking",
    description:
      "Monitor stored agricultural products with batch tracking and inventory control.",
    icon: Package,
    color: "from-orange-500 to-yellow-500",
  },
  {
    title: "Export Documentation",
    description:
      "Automated export certificates, compliance documents, and customs tracking.",
    icon: Globe2,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Farm-to-Export Traceability",
    description:
      "End-to-end tracking from farmer → processing → export ensuring transparency.",
    icon: Ship,
    color: "from-emerald-500 to-teal-500",
  },
];

export default function Services() {
  return (
    <section className="py-28 bg-white relative overflow-hidden">

      {/* Background glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 blur-3xl rounded-full opacity-40" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-green-100 blur-3xl rounded-full opacity-40" />

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">

        {/* Header */}
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
          Our Core
          <span className="text-green-600"> Services</span>
        </h2>

        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
          We deliver advanced ICT solutions and agricultural traceability systems
          that connect technology, farmers, and global markets.
        </p>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {services.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="group relative bg-white border border-gray-100 rounded-3xl p-8 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-left"
              >

                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-r ${item.color} shadow-lg mb-5`}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500 mt-3 leading-relaxed">
                  {item.description}
                </p>

                {/* Hover effect */}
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