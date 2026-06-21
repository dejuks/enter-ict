"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const slides = [
  {
    image: "/images/ai.jpg",
    title: "AI & Digital Transformation",
    subtitle:
      "Empowering businesses with Artificial Intelligence and innovative technology solutions.",
  },
  {
    image: "/images/software.jpg",
    title: "Custom Software Development",
    subtitle:
      "Scalable web, mobile, and enterprise applications designed for growth.",
  },
  {
    image: "/images/coffee.jpg",
    title: "Premium Ethiopian Coffee Export",
    subtitle:
      "Delivering world-class coffee products to international markets.",
  },
  {
    image: "/images/agriculture.jpg",
    title: "Agricultural Product Trading",
    subtitle:
      "Connecting local producers with global opportunities.",
  },
  {
    image: "/images/cloud.jpg",
    title: "Cloud & Cyber Security",
    subtitle:
      "Secure, scalable, and modern infrastructure solutions.",
  },
];
export default function ShowcaseSlider() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <span className="text-blue-600 font-semibold">
            Our Expertise
          </span>

          <h2 className="text-5xl font-bold mt-3">
            Technology & Agricultural Excellence
          </h2>

          <p className="mt-4 text-gray-600">
            Discover our innovative solutions and premium
            agricultural products.
          </p>
        </div>

        <Swiper
          modules={[
            Autoplay,
            Pagination,
            Navigation,
          ]}
          autoplay={{
            delay: 5000,
          }}
          pagination={{
            clickable: true,
          }}
          navigation
          loop
          className="rounded-3xl overflow-hidden shadow-2xl"
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="relative h-[600px]">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/50" />

                {/* Content */}
                <div className="absolute inset-0 flex items-center">
                  <div className="max-w-3xl px-12 text-white">
                    <span className="bg-blue-600 px-4 py-2 rounded-full">
                      ENTER ICT Solutions & Trading PLC
                    </span>

                    <h2 className="mt-6 text-5xl font-bold">
                      {slide.title}
                    </h2>

                    <p className="mt-6 text-xl text-gray-200">
                      {slide.subtitle}
                    </p>

                    <button className="mt-8 bg-white text-slate-900 px-8 py-4 rounded-xl font-semibold hover:scale-105 transition">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}