import React from "react";
import { Building2 } from "lucide-react";

export default function PartnerLogos() {
  const partners = [
    "Global MedTech",
    "Healthcare Solutions Inc",
    "MedEquip Global",
    "Surgical Innovations",
    "BioMed Supply Co",
    "Premier Medical"
  ];

  return (
    <div className="bg-gray-50 py-16 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider mb-8">
          Trusted by Leading Healthcare Organizations
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-4 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100"
            >
              <Building2 className="w-8 h-8 text-gray-400 mb-2" />
              <div className="text-xs font-medium text-gray-600 text-center">
                {partner}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}