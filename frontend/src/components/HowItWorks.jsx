import React from "react";
import { Link } from "react-router-dom";

function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Real-time Sensor Data Collection",
      description:
        "Our system continuously gathers data from connected IoT sensors across all labs, monitoring temperature, humidity, energy usage, and equipment status in real time.",
      image: "/images/csed.jpeg",
    },
    {
      number: "2",
      title: "Automated Control & Alerts",
      description:
        "Based on collected data, automation triggers control lab devices like lights, AC, or security locks. Faculty and admins receive instant alerts for anomalies or safety concerns.",
      image: "/images/g_block.jpeg",
    },
    {
      number: "3",
      title: "Energy Monitoring & Security",
      description:
        "Track energy consumption patterns and identify wastage points. Integrated security systems ensure only authorized personnel can access labs, with live monitoring.",
      image: "/images/c_block.jpeg",
    },
    {
      number: "4",
      title: "Interactive Reports & Dashboards",
      description:
        "Admins and faculty can view intuitive dashboards with analytics, historical trends, and automated reports for better decision-making and lab resource management.",
      image: "/images/b_block.jpeg",
    },
  ];

  return (
    <div className="relative isolate px-6 py-24 lg:px-8 font-inter bg-gray-50 text-gray-900 min-h-screen">
      {/* Background effects */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80 pointer-events-none"
      >
        <div
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#4f46e5] to-[#22d3ee] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
        />
      </div>

      {/* Header */}
      <div className="max-w-6xl mx-auto z-10 relative">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-4">
          How Smart Lab Automation Works
        </h1>
        <p className="text-lg text-center text-gray-600 mb-16 max-w-3xl mx-auto">
          From real-time monitoring to automated controls, our system empowers
          faculty and lab admins to manage labs efficiently and securely.
        </p>

        {/* Steps */}
        <div className="space-y-20">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 bg-white shadow-lg ${
                index % 2 === 0 ? "" : "md:flex-row-reverse"
              }`}
            >
              {/* Text Content */}
              <div className="md:w-1/2 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start mb-3">
                  <div className="w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center text-lg font-bold">
                    {step.number}
                  </div>
                  <h2 className="text-2xl font-semibold text-gray-800 ml-4">
                    {step.title}
                  </h2>
                </div>
                <p className="text-gray-700 text-lg">{step.description}</p>
              </div>

              {/* Image */}
              <div className="md:w-1/2">
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full rounded-xl shadow-md"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-24">
          <p className="text-xl text-gray-800 font-medium mb-6">
            Ready to transform your labs into smart, automated spaces?
          </p>
          <Link
            to="/upload-section"
            className="inline-block rounded-full bg-indigo-600 px-8 py-3 text-lg font-semibold text-white hover:bg-indigo-700 transition duration-300"
          >
            Get Started Now
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HowItWorks;
