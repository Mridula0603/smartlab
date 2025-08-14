import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

function UploadSection() {
  const [activeTab, setActiveTab] = useState("energy");

  // Dummy data
  const energyData = [
    { day: "Mon", total: 1200, ac: 500, lights: 300, pc: 400 },
    { day: "Tue", total: 980, ac: 400, lights: 280, pc: 300 },
    { day: "Wed", total: 1300, ac: 600, lights: 350, pc: 350 },
    { day: "Thu", total: 800, ac: 300, lights: 200, pc: 300 },
    { day: "Fri", total: 1500, ac: 700, lights: 400, pc: 400 },
  ];

  const labUsageData = [
    { day: "Mon", acHours: 5, pcHours: 8, lightHours: 10 },
    { day: "Tue", acHours: 4, pcHours: 7, lightHours: 9 },
    { day: "Wed", acHours: 6, pcHours: 9, lightHours: 11 },
    { day: "Thu", acHours: 3, pcHours: 6, lightHours: 8 },
    { day: "Fri", acHours: 7, pcHours: 10, lightHours: 12 },
  ];

  const alerts = [
    { date: "13-08-2025", message: "High consumption detected: 1500W" },
    { date: "12-08-2025", message: "High consumption detected: 1300W" },
  ];

  return (
    <div className="p-6 pt-24"> {/* Added pt-24 to push content down */}
      <h1 className="text-2xl font-bold mb-4">Smart Lab Dashboard</h1>
      <h2 className="text-xl font-semibold mb-6">Reports & Analytics</h2>

      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setActiveTab("energy")}
          className={`p-4 border rounded-lg flex-1 text-left ${
            activeTab === "energy" ? "bg-blue-100 border-blue-400" : "bg-white"
          }`}
        >
          <h3 className="font-semibold">Energy Consumption</h3>
          <p className="text-sm text-gray-500">
            Power usage and consumption patterns
          </p>
        </button>
        <button
          onClick={() => setActiveTab("usage")}
          className={`p-4 border rounded-lg flex-1 text-left ${
            activeTab === "usage" ? "bg-blue-100 border-blue-400" : "bg-white"
          }`}
        >
          <h3 className="font-semibold">Lab Usage</h3>
          <p className="text-sm text-gray-500">
            Occupancy and utilization statistics
          </p>
        </button>
        <button
          onClick={() => setActiveTab("alerts")}
          className={`p-4 border rounded-lg flex-1 text-left ${
            activeTab === "alerts" ? "bg-blue-100 border-blue-400" : "bg-white"
          }`}
        >
          <h3 className="font-semibold">System Alerts</h3>
          <p className="text-sm text-gray-500">
            Alert history and system notifications
          </p>
        </button>
      </div>

      {/* Content */}
      {activeTab === "energy" && (
        <div>
          <h3 className="text-lg font-semibold mb-4">
            Energy Consumption Report Preview
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={energyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="total" fill="#8884d8" name="Total (W)" />
              <Bar dataKey="ac" fill="#82ca9d" name="AC (W)" />
              <Bar dataKey="lights" fill="#ffc658" name="Lights (W)" />
              <Bar dataKey="pc" fill="#ff8042" name="PC (W)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {activeTab === "usage" && (
        <div>
          <h3 className="text-lg font-semibold mb-4">Lab Usage Hours</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={labUsageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="acHours" fill="#82ca9d" name="AC Hours" />
              <Bar dataKey="pcHours" fill="#8884d8" name="PC Hours" />
              <Bar dataKey="lightHours" fill="#ffc658" name="Light Hours" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {activeTab === "alerts" && (
        <div>
          <h3 className="text-lg font-semibold mb-4">System Alerts</h3>
          <ul className="list-disc pl-6">
            {alerts.map((alert, index) => (
              <li key={index} className="mb-2">
                <span className="font-semibold">{alert.date}: </span>
                {alert.message}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default UploadSection;
