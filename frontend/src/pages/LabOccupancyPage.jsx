import React from "react";
import { Link } from "react-router-dom";

// Dummy data for demonstration
const humanOccupancy = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  label: `R1`, // Only show room, not PC number
  occupied: i % 2 === 0, // Alternate occupied status for demo
}));

const pcOccupancy = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  label: `PC${String(i + 1).padStart(2, "0")}`,
  occupied: i % 3 === 0, // Alternate occupied status for demo
}));

function LabOccupancyPage() {
  const humanOccupied = humanOccupancy.filter((o) => o.occupied).length;
  const pcOccupied = pcOccupancy.filter((o) => o.occupied).length;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-8 px-4">
      <div className="max-w-6xl w-full bg-white rounded-xl shadow-lg p-8 flex flex-col md:flex-row gap-8">
        {/* Human Occupancy */}
        <div className="flex-1 flex flex-col items-center">
          <h2 className="text-3xl font-bold text-purple-700 mb-2 text-center">Lab Human Occupancy</h2>
          <p className="text-lg text-gray-600 mb-6 text-center">
            Real-time occupancy status of the lab.
          </p>
          <div className="grid grid-cols-5 gap-4 mb-6">
            {humanOccupancy.map((item) => (
              <div
                key={item.id}
                className={`rounded-lg px-4 py-3 text-center font-bold text-white ${
                  item.occupied ? "bg-green-500" : "bg-gray-400"
                }`}
              >
                {item.label}
              </div>
            ))}
          </div>
          <div className="text-lg mb-4">
            <span className="text-green-700 font-bold">{humanOccupied}</span> occupied out of{" "}
            <span className="text-blue-700 font-bold">{humanOccupancy.length}</span> seats.
          </div>
          <Link
            to="/upload-section"
            className="mt-2 inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg shadow transition"
          >
            Go to Analytics
          </Link>
        </div>
        {/* PC Occupancy */}
        <div className="flex-1 flex flex-col items-center">
          <h2 className="text-3xl font-bold text-indigo-700 mb-2 text-center">Lab PC Occupancy</h2>
          <p className="text-lg text-gray-600 mb-6 text-center">
            Real-time PC usage status of the lab workstations.
          </p>
          <div className="grid grid-cols-5 gap-4 mb-6">
            {pcOccupancy.map((item) => (
              <div
                key={item.id}
                className={`rounded-lg px-4 py-3 text-center font-bold text-white ${
                  item.occupied ? "bg-blue-500" : "bg-gray-400"
                }`}
              >
                {item.label}
              </div>
            ))}
          </div>
          <div className="text-lg mb-4">
            <span className="text-blue-700 font-bold">{pcOccupied}</span> occupied out of{" "}
            <span className="text-purple-700 font-bold">{pcOccupancy.length}</span> PCs.
          </div>
          <Link
            to="/upload-section"
            className="mt-2 inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-lg shadow transition"
          >
            Go to Analytics
          </Link>
        </div>
      </div>
    </div>
  );
}

export default LabOccupancyPage;