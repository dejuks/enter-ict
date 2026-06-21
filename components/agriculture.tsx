"use client";

import {
  Coffee,
  Wheat,
  Leaf,
  Sprout,
  Package,
  Globe,
  Apple,
  LucideIcon,
  TrendingUp,
  Shield,
  Award,
  Truck,
  BarChart,
  QrCode,
  CheckCircle,
  Eye,
  Zap,
  Droplets,
  Sun,
  Cloud,
  Layers,
  Link,
  Scan,
  Cpu,
  MapPin,
  Ruler,
  Timer,
  Thermometer
} from "lucide-react";

interface Product {
  title: string;
  icon: LucideIcon;
  description: string;
  color: string;
  traceability: string[];
}

const products: Product[] = [
  {
    title: "Premium Ethiopian Coffee",
    icon: Coffee,
    description:
      "High-quality Arabica coffee with full traceability from farm to cup. Sourced from Ethiopia's renowned coffee-growing regions with blockchain-enabled tracking.",
    color: "from-amber-600 to-orange-500",
    traceability: ["Farm to Cup", "Blockchain Tracking", "Quality Grading", "Direct Sourcing"]
  },
  {
    title: "Organic Tea Products",
    icon: Leaf,
    description:
      "Premium organic tea with complete supply chain visibility. From leaf to package, every step is tracked for quality and sustainability.",
    color: "from-green-600 to-emerald-500",
    traceability: ["Organic Certified", "Batch Tracing", "Sustainable Sourcing", "Quality Control"]
  },
  {
    title: "Ethiopian Spices",
    icon: Sprout,
    description:
      "Authentic Ethiopian spices with full traceability. Including black cumin, cardamom, fenugreek, and ginger with documented origin and processing.",
    color: "from-yellow-500 to-amber-400",
    traceability: ["Origin Certified", "Processing Documentation", "Quality Assurance", "Export Ready"]
  },
  {
    title: "Premium Avocado",
    icon: Apple,
    description:
      "High-quality Hass avocados with complete traceability. Sourced from Ethiopian highlands with tracking from orchard to export container.",
    color: "from-green-600 to-lime-500",
    traceability: ["Orchard Tracking", "Harvest Documentation", "Cold Chain Monitoring", "Export Ready"]
  },
  {
    title: "Pulses & Beans",
    icon: Package,
    description:
      "Export-quality mung beans, kidney beans, chickpeas, and other pulses with full supply chain transparency and quality certification.",
    color: "from-lime-600 to-green-500",
    traceability: ["Farm Sourcing", "Quality Testing", "Batch Tracking", "Certified Export"]
  },
  {
    title: "Cereals Trading",
    icon: Wheat,
    description:
      "Quality cereals including wheat, maize, and sorghum with documented sourcing and supply chain management for domestic and international buyers.",
    color: "from-orange-600 to-yellow-500",
    traceability: ["Origin Verified", "Quality Grading", "Supply Chain Tracking", "Market Ready"]
  },
  {
    title: "Agricultural Export",
    icon: Globe,
    description:
      "Efficient supply chain management and export services connecting Ethiopian agricultural products to global markets with full traceability.",
    color: "from-blue-600 to-cyan-500",
    traceability: ["Global Reach", "Logistics Tracking", "Compliance Verified", "Export Documentation"]
  },
  {
    title: "Value Chain Solutions",
    icon: TrendingUp,
    description:
      "End-to-end agricultural value chain solutions from input supply to market access, with integrated traceability and quality management systems.",
    color: "from-purple-600 to-indigo-500",
    traceability: ["End-to-End", "Digital Platform", "Quality Management", "Market Linkage"]
  },
  {
    title: "Digital Traceability",
    icon: QrCode,
    description:
      "Blockchain and QR code-based traceability solutions that provide complete transparency from farm to consumer for all agricultural products.",
    color: "from-cyan-600 to-blue-500",
    traceability: ["Blockchain Powered", "QR Code System", "Real-Time Tracking", "Consumer Transparency"]
  }
];

export default function Agriculture() {
  return (
    <>
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .float-animation {
          animation: float 3s ease-in-out infinite;
        }
        
        .traceability-badge {
          transition: all 0.3s ease;
        }
        .traceability-badge:hover {
          transform: translateY(-2px);
          background: rgba(255,255,255,0.15);
        }
        
        .product-card {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px -12px rgba(0,0,0,0.25);
        }
        
        .icon-gradient {
          transition: all 0.4s ease;
        }
        .product-card:hover .icon-gradient {
          transform: scale(1.05) rotate(-5deg);
        }
        
        .learn-more {
          transition: all 0.3s ease;
        }
        .product-card:hover .learn-more {
          transform: translateX(8px);
        }
        
        .hover-bg {
          transition: all 0.6s ease;
        }
        .product-card:hover .hover-bg {
          opacity: 1;
          transform: scale(1.5);
        }
      `}</style>

      <section
        id="agriculture"
        className="py-28 bg-gradient-to-b from-green-50 via-white to-green-50"
      >
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-5 py-2 rounded-full text-sm font-semibold">
              <Scan className="w-4 h-4" />
              Agricultural Value Chain & Traceability
            </div>

            <h2 className="text-5xl md:text-6xl font-bold mt-6">
              Premium Agricultural
              <span className="text-green-600"> Products</span>
            </h2>

            <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600">
              ENTER ICT provides integrated agricultural value chain solutions with 
              <span className="text-green-700 font-semibold"> complete traceability</span> 
              from farm to market. We connect Ethiopian farmers to global buyers through 
              transparent, sustainable, and technology-driven supply chains.
            </p>

            {/* Traceability Highlight */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 rounded-full px-4 py-2">
                <QrCode className="w-4 h-4 text-green-600" />
                <span className="text-sm text-gray-700">QR Code Tracking</span>
              </div>
              <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-4 py-2">
                <Cpu className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-gray-700">Blockchain Enabled</span>
              </div>
              <div className="inline-flex items-center gap-2 bg-purple-50 border border-purple-200 rounded-full px-4 py-2">
                <MapPin className="w-4 h-4 text-purple-600" />
                <span className="text-sm text-gray-700">Farm to Fork</span>
              </div>
              <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-2">
                <Award className="w-4 h-4 text-amber-600" />
                <span className="text-sm text-gray-700">Quality Certified</span>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => {
              const Icon = product.icon;

              return (
                <div
                  key={index}
                  className="product-card group relative overflow-hidden rounded-3xl bg-white p-8 border border-gray-100 shadow-lg"
                >
                  {/* Gradient Top */}
                  <div
                    className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${product.color}`}
                  />

                  {/* Icon */}
                  <div
                    className={`icon-gradient w-20 h-20 rounded-2xl bg-gradient-to-r ${product.color} flex items-center justify-center text-white shadow-lg`}
                  >
                    <Icon size={40} />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold mt-8 mb-4 group-hover:text-green-600 transition">
                    {product.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Traceability Tags */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {product.traceability.map((tag, i) => (
                      <span
                        key={i}
                        className="traceability-badge inline-flex items-center gap-1 text-[10px] bg-green-50 text-green-700 px-2.5 py-1 rounded-full border border-green-100"
                      >
                        <CheckCircle className="w-2.5 h-2.5" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-6">
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" />
                      Fully Traceable
                    </span>

                    <button className="learn-more text-green-600 font-semibold inline-flex items-center gap-1">
                      Trace Product
                      <Scan className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Hover Effect */}
                  <div className="hover-bg absolute -bottom-20 -right-20 w-40 h-40 bg-green-100 rounded-full opacity-0" />
                </div>
              );
            })}
          </div>

          {/* Traceability Banner */}
          <div className="mt-24 rounded-3xl bg-gradient-to-r from-green-700 via-green-600 to-emerald-600 text-white p-12 text-center shadow-2xl">
            <div className="flex justify-center mb-6">
              <div className="inline-flex items-center gap-4 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3">
                <QrCode className="w-6 h-6" />
                <span className="text-sm font-semibold tracking-wider">FULL TRACEABILITY SYSTEM</span>
                <Shield className="w-6 h-6" />
              </div>
            </div>

            <h3 className="text-4xl font-bold">
              Transparent Supply Chain from Farm to Market
            </h3>

            <p className="mt-4 text-lg text-green-100 max-w-3xl mx-auto">
              Our integrated traceability platform uses blockchain and QR code technology 
              to provide complete visibility into every step of the agricultural value chain — 
              ensuring quality, sustainability, and consumer trust.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Farm Origin</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <Truck className="w-4 h-4" />
                <span className="text-sm">Logistics</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <BarChart className="w-4 h-4" />
                <span className="text-sm">Quality Control</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <Globe className="w-4 h-4" />
                <span className="text-sm">Export & Delivery</span>
              </div>
            </div>

            <button className="mt-8 bg-white text-green-700 px-8 py-4 rounded-xl font-bold hover:scale-105 transition-all inline-flex items-center gap-2 shadow-xl">
              <Scan className="w-5 h-5" />
              Explore Traceability
            </button>
          </div>

          {/* Value Chain Features */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: QrCode, label: "QR Code Tracking", sub: "Scan & Verify" },
              { icon: Shield, label: "Quality Certified", sub: "International Standards" },
              { icon: Link, label: "Supply Chain", sub: "End-to-End Visibility" },
              { icon: TrendingUp, label: "Value Addition", sub: "Maximize Returns" }
            ].map((feature, i) => (
              <div key={i} className="text-center p-6 bg-white rounded-2xl shadow-md border border-gray-100">
                <div className="w-12 h-12 mx-auto bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                  <feature.icon className="w-6 h-6" />
                </div>
                <p className="font-bold mt-3">{feature.label}</p>
                <p className="text-sm text-gray-500">{feature.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}