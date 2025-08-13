import React from "react";

export default function ContactDetails() {
  const teamMembers = [
    { name: "Akshat Gupta", email: "agupta3_be22@thapar.edu" },
    { name: "Garima Garg", email: "ggarg2_be22@thapar.edu" },
    { name: "Gitika Goyal", email: "ggoyal_be22@thapar.edu" },
    { name: "Mridula Pal", email: "mpal_be22@thapar.edu" },
    { name: "Pooja Maheshwari", email: "pmaheshwari_be22@thapar.edu" }
  ];

return (
    <div className="min-h-screen bg-gray-50 py-12 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-12">Meet Our Team</h1>
        <div className="grid gap-8 md:grid-cols-3">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <h2 className="text-xl font-semibold text-gray-800">{member.name}</h2>
              <p className="text-gray-600">{member.role}</p>
              <p className="mt-2 text-gray-500">{member.email}</p>
              <p className="text-gray-500">{member.phone}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
