"use client";

import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Code2,
  Globe,
  Sprout,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-black via-slate-950 to-black text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">

        {/* TOP GRID */}
        <div className="grid md:grid-cols-4 gap-10">

          {/* ABOUT */}
          <div>
            <h2 className="text-2xl font-bold">
              ENTER ICT <span className="text-green-500">Solutions</span>
            </h2>

            <p className="text-gray-400 mt-4 leading-relaxed text-sm">
              ENTER ICT Solutions & Trading PLC is an integrated Ethiopian company
              delivering ICT solutions, AI systems, agricultural trade, and
              digital traceability from farmers to global export markets.
            </p>

            {/* SOCIAL (SAFE VERSION) */}
            <div className="flex gap-3 mt-6">

              <a
                href="#"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/10 hover:bg-blue-600 transition"
              >
                in
              </a>

              <a
                href="#"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/10 hover:bg-sky-500 transition"
              >
                X
              </a>

              <a
                href="#"
                className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/10 hover:bg-gray-700 transition"
              >
                GH
              </a>

            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>

            <ul className="space-y-3 text-gray-400 text-sm">

              {["Home", "About", "Services", "Projects", "Contact"].map(
                (item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 hover:text-white cursor-pointer transition"
                  >
                    <ArrowRight size={14} />
                    {item}
                  </li>
                )
              )}

            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>

            <ul className="space-y-3 text-gray-400 text-sm">

              <li className="flex items-center gap-2">
                <Code2 size={16} /> ICT Solutions
              </li>

              <li className="flex items-center gap-2">
                <Globe size={16} /> Digital Trade
              </li>

              <li className="flex items-center gap-2">
                <Sprout size={16} /> Agriculture Export
              </li>

              <li className="flex items-center gap-2">
                <Globe size={16} /> Traceability System
              </li>

            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>

            <div className="space-y-4 text-gray-400 text-sm">

              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-green-500" />
                Addis Ababa, Ethiopia
              </div>

              <div className="flex items-center gap-2">
                <Phone size={16} className="text-blue-500" />
                +251 900 000 000
              </div>

              <div className="flex items-center gap-2">
                <Mail size={16} className="text-yellow-500" />
                info@enterict.com
              </div>

            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-white/10 my-10" />

        {/* BOTTOM */}
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs">

          <p>
            © {new Date().getFullYear()} ENTER ICT Solutions & Trading PLC
          </p>

          <p className="mt-3 md:mt-0 text-center">
            Technology • Innovation • Agriculture • Trade
          </p>

        </div>

      </div>
    </footer>
  );
}