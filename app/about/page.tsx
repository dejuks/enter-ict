"use client";

import {
  CheckCircle,
  Globe,
  BarChart3,
  Lightbulb,
  Layers,
} from "lucide-react";

export default function About() {
  return (
    <section className="py-28 bg-white relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 blur-3xl rounded-full opacity-40" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-green-100 blur-3xl rounded-full opacity-40" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-medium">
            About Our Company
          </span>

          <h2 className="text-4xl md:text-6xl font-bold mt-6">
            ENTER ICT Solution &
            <span className="text-green-600">
              {" "}Trading PLC
            </span>
          </h2>

          <p className="text-gray-600 max-w-3xl mx-auto mt-6 text-lg leading-relaxed">
            A leading Ethiopian integrated technology, agribusiness, consultancy,
            research, and trading company driving digital transformation,
            agricultural modernization, and sustainable economic growth.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* LEFT TEXT */}
          <div className="space-y-6 text-gray-700 leading-relaxed">

            <p>
              ENTER ICT Solution and Trading PLC is a newly established Ethiopian
              integrated company committed to delivering innovative, reliable,
              and sustainable solutions supporting national development agendas.
            </p>

            <p>
              Unlike conventional firms, ENTER operates an integrated business model
              combining <span className="font-semibold text-gray-900">
              eleven core competencies</span> across ICT, agriculture, consultancy,
              research, and trade.
            </p>

            <p>
              The company is registered as a Private Limited Company (PLC) in Addis Ababa,
              with expansion plans across Ethiopia and East Africa including Kenya,
              Uganda, and Tanzania by 2035.
            </p>

            {/* Mission & Vision */}
            <div className="grid sm:grid-cols-2 gap-6 mt-8">

              <div className="p-6 rounded-2xl border bg-gray-50">
                <h3 className="font-bold text-lg mb-2">
                  Our Mission
                </h3>
                <p className="text-sm text-gray-600">
                  Deliver practical, technology-driven and market-oriented solutions
                  that empower institutions, investors, and enterprises.
                </p>
              </div>

              <div className="p-6 rounded-2xl border bg-gray-50">
                <h3 className="font-bold text-lg mb-2">
                  Our Vision
                </h3>
                <p className="text-sm text-gray-600">
                  To become a leading and trusted solutions company in Ethiopia
                  and across East Africa.
                </p>
              </div>

            </div>
          </div>

          {/* RIGHT FEATURES */}
          <div className="space-y-6">

            {/* Feature Card */}
            <div className="p-6 rounded-2xl border shadow-sm hover:shadow-lg transition bg-white">
              <div className="flex items-center gap-3 mb-3">
                <Globe className="text-blue-600" />
                <h3 className="font-bold text-lg">One-Stop Solution</h3>
              </div>
              <p className="text-gray-600 text-sm">
                Clients access ICT, agriculture, consultancy, and trade services
                from a single accountable partner.
              </p>
            </div>

            <div className="p-6 rounded-2xl border shadow-sm hover:shadow-lg transition bg-white">
              <div className="flex items-center gap-3 mb-3">
                <Layers className="text-green-600" />
                <h3 className="font-bold text-lg">End-to-End Support</h3>
              </div>
              <p className="text-gray-600 text-sm">
                From feasibility studies to implementation, supply chain,
                and market access solutions.
              </p>
            </div>

            <div className="p-6 rounded-2xl border shadow-sm hover:shadow-lg transition bg-white">
              <div className="flex items-center gap-3 mb-3">
                <BarChart3 className="text-purple-600" />
                <h3 className="font-bold text-lg">Data-Driven Approach</h3>
              </div>
              <p className="text-gray-600 text-sm">
                All solutions are backed by research, analytics,
                and performance monitoring systems.
              </p>
            </div>

            <div className="p-6 rounded-2xl border shadow-sm hover:shadow-lg transition bg-white">
              <div className="flex items-center gap-3 mb-3">
                <Lightbulb className="text-yellow-500" />
                <h3 className="font-bold text-lg">Global Standards</h3>
              </div>
              <p className="text-gray-600 text-sm">
                Combining local expertise with international best practices
                for scalable impact.
              </p>
            </div>

          </div>
        </div>

        {/* Value Proposition */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">

          <div className="p-6 rounded-2xl bg-green-50 border">
            <CheckCircle className="text-green-600 mb-3" />
            <h3 className="font-bold mb-2">Integrated Model</h3>
            <p className="text-sm text-gray-600">
              ICT + Agriculture + Consultancy + Trade in one ecosystem.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-blue-50 border">
            <CheckCircle className="text-blue-600 mb-3" />
            <h3 className="font-bold mb-2">Strong Growth</h3>
            <p className="text-sm text-gray-600">
              ETB 90M revenue projection with strong profitability by year 5.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-purple-50 border">
            <CheckCircle className="text-purple-600 mb-3" />
            <h3 className="font-bold mb-2">East Africa Expansion</h3>
            <p className="text-sm text-gray-600">
              Scaling operations across Kenya, Uganda, and Tanzania by 2035.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}