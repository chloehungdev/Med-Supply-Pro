import React from "react";
import { ShieldCheck, Award, Truck, Users } from "lucide-react";

export default function TrustBadges() {
  const badges = [
    {
      icon: ShieldCheck,
      title: "ISO Certified",
      description: "ISO 9001 & 13485 compliant suppliers"
    },
    {
      icon: Award,
      title: "FDA Registered",
      description: "Full regulatory compliance"
    },
    {
      icon: Truck,
      title: "Fast Lead Times",
      description: "Efficient global logistics"
    },
    {
      icon: Users,
      title: "Government Ready",
      description: "DUNS & CAGE certified"
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
      {badges.map((badge, index) => (
        <div key={index} className="text-center group">
          <div className="w-16 h-16 mx-auto mb-4 bg-blue-50 rounded-2xl flex items-center justify-center group-hover:bg-blue-100 transition-colors">
            <badge.icon className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">{badge.title}</h3>
          <p className="text-sm text-gray-600">{badge.description}</p>
        </div>
      ))}
    </div>
  );
}