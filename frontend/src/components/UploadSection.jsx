import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

function UploadSection() {
  const [labData] = useState([
    { name: "Lab A", power: 320, occupancy: 18 },
    { name: "Lab B", power: 280, occupancy: 12 },
    { name: "Lab C", power: 150, occupancy: 6 },
    { name: "Lab D", power: 400, occupancy: 20 }
  ]);

  return (
    <div className="p-6 bg-white rounded-xl shadow-md w-full mt-24">
  <h2 className="text-xl font-bold mb-4 text-gray-800">
    Smart Lab Automation – Power & Occupancy Analytics
  </h2>

  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={labData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Bar dataKey="power" fill="#8884d8" name="Power Usage (W)" />
      <Bar dataKey="occupancy" fill="#82ca9d" name="Occupancy (People)" />
    </BarChart>
  </ResponsiveContainer>
</div>

  );
}

export default UploadSection;
