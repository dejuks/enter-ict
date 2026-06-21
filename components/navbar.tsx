"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "ICT Solutions", href: "/ict-solutions" },
    { name: "Agri Traceability", href: "/business-divisions" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-gray-200">

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* LOGO WITH IMAGE */}
        <div className="flex items-center gap-3">

          <div className="w-10 h-10 relative rounded-xl overflow-hidden shadow-md">
            <Image
              src="/logo.jpeg"
              alt="ENTER ICT Logo"
              fill
              className="object-cover"
            />
          </div>

          <h1 className="font-bold text-xl tracking-wide text-gray-900">
            ENTER ICT
          </h1>
        </div>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">

          {links.map((link, i) => (
            <a
              key={i}
              href={link.href}
              className="relative group hover:text-blue-600 transition"
            >
              {link.name}

              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-600 group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}

        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <button className="bg-gradient-to-r from-blue-600 to-green-500 text-white px-5 py-2.5 rounded-xl font-medium shadow-md hover:shadow-xl hover:scale-105 transition">
            Get Started
          </button>
        </div>

        {/* MOBILE MENU */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg border"
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-white border-t px-6 py-4 space-y-4 text-gray-700">

          {links.map((link, i) => (
            <a
              key={i}
              href={link.href}
              className="block hover:text-blue-600 transition"
              onClick={() => setOpen(false)}
            >
              {link.name}
            </a>
          ))}

          <button className="w-full mt-3 bg-gradient-to-r from-blue-600 to-green-500 text-white py-3 rounded-xl">
            Get Started
          </button>

        </div>
      )}

    </header>
  );
}