"use client";

import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight,
  Code,
  Database,
  Building2,
  Globe,
  Monitor,
  Smartphone,
  Cloud,
  Shield,
  Users,
  Briefcase,
  FileText,
  Building,
  Server,
  Network,
  Lock,
  BarChart,
  Settings,
  Laptop,
  Layout,
  Calendar,
  CreditCard,
  Phone,
  Mail,
  Home,
  MapPin,
  Clock,
  Award,
  CheckCircle
} from 'lucide-react';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Custom Software Development",
      subtitle: "Tailored Solutions for Your Business",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1920&q=80",
      gradient: "from-blue-900/90 via-indigo-900/85 to-purple-900/90"
    },
    {
      title: "Enterprise Resource Planning",
      subtitle: "Integrated Business Management",
      image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1920&q=80",
      gradient: "from-slate-900/90 via-gray-900/85 to-zinc-900/90"
    },
    {
      title: "Government Service Automation",
      subtitle: "Modernizing Public Services",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&q=80",
      gradient: "from-emerald-900/90 via-teal-900/85 to-cyan-900/90"
    },
    {
      title: "Municipal Automation",
      subtitle: "Smart City Solutions",
      image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1920&q=80",
      gradient: "from-blue-900/90 via-sky-900/85 to-cyan-900/90"
    },
    {
      title: "E-Service Platforms",
      subtitle: "Digital Service Delivery",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1920&q=80",
      gradient: "from-indigo-900/90 via-purple-900/85 to-pink-900/90"
    },
    {
      title: "Cloud & Data Management",
      subtitle: "Secure & Scalable Infrastructure",
      image: "https://images.unsplash.com/photo-1544198365-f5d60b6d8190?w=1920&q=80",
      gradient: "from-slate-900/90 via-blue-900/85 to-indigo-900/90"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <>
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(1.05); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }

        .slide-image {
          animation: fadeIn 1s ease-out forwards;
        }

        .slide-text {
          animation: slideUp 0.8s ease-out forwards;
        }

        .nav-button {
          transition: all 0.3s ease;
        }
        .nav-button:hover {
          background: rgba(255,255,255,0.15);
          transform: scale(1.1);
        }

        .dot-active {
          background: white;
          width: 32px;
          transition: all 0.4s ease;
        }
        .dot-inactive {
          background: rgba(255,255,255,0.2);
          width: 8px;
          transition: all 0.4s ease;
        }
        .dot-inactive:hover {
          background: rgba(255,255,255,0.4);
          width: 16px;
        }

        .service-icon {
          animation: float 6s ease-in-out infinite;
        }

        .tech-tag {
          transition: all 0.3s ease;
          cursor: default;
        }
        .tech-tag:hover {
          transform: translateY(-2px);
          background: rgba(255,255,255,0.12);
          border-color: rgba(255,255,255,0.3);
        }
      `}</style>

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img 
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover slide-image"
            />
            <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient}`}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20"></div>
          </div>
        ))}

        {/* Floating Icons */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[
            { Icon: Code, x: 10, y: 15, delay: 0 },
            { Icon: Database, x: 85, y: 10, delay: 1.5 },
            { Icon: Cloud, x: 90, y: 75, delay: 3 },
            { Icon: Shield, x: 5, y: 80, delay: 4.5 },
            { Icon: Server, x: 50, y: 5, delay: 2 },
            { Icon: Network, x: 45, y: 92, delay: 3.5 },
            { Icon: Building, x: 75, y: 45, delay: 1 },
            { Icon: Globe, x: 20, y: 50, delay: 2.5 }
          ].map((item, i) => (
            <div
              key={i}
              className="absolute service-icon"
              style={{
                left: `${item.x}%`,
                top: `${item.y}%`,
                opacity: 0.05 + Math.random() * 0.05,
                animationDelay: `${item.delay}s`
              }}
            >
              <item.Icon className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 sm:left-8 z-20 p-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-white/50 hover:text-white nav-button"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 sm:right-8 z-20 p-3 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-white/50 hover:text-white nav-button"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex gap-2.5">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-1 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-white w-8' : 'bg-white/20 w-3 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

        {/* Main Content - Only Titles */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="slide-text">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="block text-white/90 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-wider">
                {slides[currentSlide].title}
              </span>
              <span className="block mt-3 bg-gradient-to-r from-white via-white/90 to-white/70 bg-clip-text text-transparent text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold">
                {slides[currentSlide].subtitle}
              </span>
            </h1>

            {/* Technology Tags - Only show on first slide or all */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
              {[
                { icon: Code, label: 'Software Dev' },
                { icon: Database, label: 'ERP' },
                { icon: Building2, label: 'Gov Automation' },
                { icon: Globe, label: 'E-Services' },
                { icon: Building, label: 'MESOB' },
                { icon: Monitor, label: 'Municipal Automation' },
                { icon: Cloud, label: 'Cloud' },
                { icon: Shield, label: 'Security' }
              ].map((tag, index) => (
                <span
                  key={index}
                  className="tech-tag inline-flex items-center gap-1.5 text-[10px] sm:text-xs text-white/50 bg-white/5 backdrop-blur-sm px-2.5 py-1.5 rounded-full border border-white/8"
                >
                  <tag.icon className="w-3 h-3" />
                  {tag.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/60 to-transparent"></div>
      </section>
    </>
  );
};

export default Hero;