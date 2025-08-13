import React from "react";
import { useNavigate } from "react-router-dom"; // Add this import

const floors = ["Floor 0", "Floor 1", "Floor 2", "Floor 3", "Floor 4"];
const labs = ["Lab 1", "Lab 2", "Lab 3", "Lab 4", "Lab 5"];

function CsedBlockPage() {
  const navigate = useNavigate(); // Initialize navigate

  return (
     <div className="bg-gray-50 min-h-screen py-8 px-4 pt-24">
      {/* pt-24 adds space at the top, adjust as needed */}
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">CSED Block</h1>
        <div className="space-y-6">
          {floors.map((floor, idx) => (
            <div key={floor} className="bg-gray-100 rounded p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div className="font-semibold text-lg mb-2 sm:mb-0">{floor}</div>
              <div className="flex flex-wrap gap-4">
                {labs.map((lab) => (
                  <button
                    key={lab}
                    className="border border-green-500 text-green-700 px-4 py-2 rounded hover:bg-green-100 transition"
                    onClick={() => navigate("/lab-occupancy")} // Add this line
                  >
                    {lab}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CsedBlockPage;