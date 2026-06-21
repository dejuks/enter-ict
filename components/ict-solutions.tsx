"use client";

import {
  Code2,
  Database,
  Network,
  Smartphone,
  ShieldCheck,
  Cloud,
} from "lucide-react";

const divisions = [
  // ================= ICT CORE SYSTEMS =================
  {
    title: "Enterprise Software Engineering",
    description:
      "We design and develop scalable enterprise-grade software systems that digitize business operations, improve efficiency, and support digital transformation across industries.",
    icon: Code2,
    color: "from-blue-600 to-cyan-500",
    category: "ICT Core Systems",
  },
  {
    title: "Integrated ERP & Business Systems",
    description:
      "Unified ERP platforms that connect finance, HR, procurement, inventory, and operations into a single intelligent management system for real-time decision making.",
    icon: Database,
    color: "from-indigo-600 to-blue-500",
    category: "ICT Core Systems",
  },
  {
    title: "Secure Network Infrastructure",
    description:
      "We build and manage secure, high-performance network infrastructures that ensure reliable connectivity, data protection, and enterprise communication systems.",
    icon: Network,
    color: "from-sky-600 to-blue-500",
    category: "ICT Core Systems",
  },
  {
    title: "Mobile & Digital Platforms",
    description:
      "Custom mobile and web applications designed to improve customer engagement, service delivery, and digital accessibility across all devices.",
    icon: Smartphone,
    color: "from-purple-600 to-indigo-500",
    category: "ICT Core Systems",
  },
  {
    title: "Cybersecurity & Risk Protection",
    description:
      "Advanced cybersecurity solutions that protect organizations from digital threats, ensure compliance, and secure critical business data.",
    icon: ShieldCheck,
    color: "from-red-600 to-orange-500",
    category: "ICT Core Systems",
  },
  {
    title: "Cloud & Digital Infrastructure",
    description:
      "Cloud-based infrastructure services including hosting, migration, backup systems, and scalable computing environments for modern enterprises.",
    icon: Cloud,
    color: "from-cyan-600 to-sky-500",
    category: "ICT Core Systems",
  },
];

export default function IctSolutions() {
  return (
    <section className="py-28 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-20">
          <span className="px-5 py-2 rounded-full bg-blue-100 text-blue-700 font-medium">
            ICT & Digital Transformation
          </span>

          <h2 className="text-5xl md:text-6xl font-bold mt-6">
            Building Intelligent
            <span className="text-green-600">
              {" "}Digital & Agricultural Systems
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-lg text-gray-600 leading-relaxed">
            ENTER ICT Solution and Trading PLC develops integrated digital ecosystems
            that connect business operations, government systems, and agricultural value chains.
            Our solutions support full traceability from farmers to export markets using smart technology.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {divisions.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl bg-white border border-gray-100 p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500"
              >

                {/* TOP GRADIENT BAR */}
                <div
                  className={`absolute top-0 left-0 h-2 w-full bg-gradient-to-r ${item.color}`}
                />

                {/* CATEGORY */}
                <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                  {item.category}
                </span>

                {/* ICON */}
                <div
                  className={`mt-6 h-20 w-20 rounded-2xl bg-gradient-to-r ${item.color} flex items-center justify-center text-white shadow-xl`}
                >
                  <Icon size={38} />
                </div>

                {/* TITLE */}
                <h3 className="mt-8 text-2xl font-bold text-gray-900 leading-snug">
                  {item.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-4 text-gray-600 leading-relaxed">
                  {item.description}
                </p>

                {/* FOOTER */}
                <div className="mt-8 flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    Digital Infrastructure Module
                  </span>

                  <button className="font-semibold text-blue-600 group-hover:translate-x-2 transition">
                    Learn More →
                  </button>
                </div>

                {/* GLOW EFFECT */}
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