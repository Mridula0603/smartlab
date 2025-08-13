import React from "react";
import { Link } from "react-router-dom";

const FeatureCards = () => {
  const cards = [
    {
      title: "CSED Block",
      description:
        "Computer Science and Engineering Department block equipped with automated lighting, IoT device control, and real-time occupancy tracking.",
      image: "/images/csed.jpeg",
      link: "/csed-block",
    },
    {
      title: "G Block",
      description:
        "A fully automated academic block with energy monitoring, remote device access, and AI-powered usage analytics.",
      image: "/images/g_block.jpeg",
      link: "/g-block",
    },
    {
      title: "C Block",
      description:
        "Engineering labs with smart energy management and environmental monitoring systems.",
      image: "/images/c_block.jpeg",
      link: "/c-block",
    },
    {
      title: "B Block",
      description:
        "Science and research block with automated systems for lab safety, occupancy detection, and sustainability.",
      image: "/images/b_block.jpeg",
      link: "/b-block",
    },
  ];

  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white text-center sm:text-4xl mb-12">
          Smart Lab Automation – Block Overview
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card) => (
            <Link
              to={card.link}
              key={card.title}
              className="transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50"
            >
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden h-full flex flex-col">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-48 w-full object-cover"
                />
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <h3 className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                    {card.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;