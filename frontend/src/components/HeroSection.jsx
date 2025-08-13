import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import FeatureCards from "./FeatureCards.jsx";

const slideshowImages = [
  "/images/slide1.jpg",
  "/images/slide2.jpg",
  "/images/slide3.jpg",
];

function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slideshowImages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Slideshow Section */}
      <section className="relative w-full flex items-center justify-center mt-12 overflow-hidden">
        <div className="w-full max-w-7xl mx-auto">
          <img
            src={slideshowImages[current]}
            alt={`Slide ${current + 1}`}
            className="w-full h-[50vh] object-cover rounded-xl shadow transition-all duration-700"
          />
        </div>
      </section>
      {/* Text Section Below Slideshow */}
      <section className="w-full flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 py-10">
        <div className="w-full max-w-7xl mx-auto">
          <div className="bg-white/80 dark:bg-gray-800/80 rounded-xl shadow p-8 md:p-12">
            <h1 className="font-poppins text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
              Smart Lab Automation is all about making our labs at Thapar Institute of Engineering & Technology smarter, faster, and easier to manage.
            </h1>
            <p className="mt-2 text-base sm:text-lg leading-7 text-gray-700 dark:text-gray-300 mb-8">
              No more running around to check if a lab is free. No more manual tracking. With this system, you can see lab availability in real time, pick the lab you need, and see exactly which workstations are occupied and which are free.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/upload-section"
                className="rounded-md bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition"
              >
                Get Started Now
              </Link>
              <Link
                to="/how-it-works"
                className="text-base font-semibold leading-6 text-gray-900 dark:text-white hover:underline"
              >
                How it Works <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <FeatureCards />
    </>
  );
}

export default HeroSection;