import React from "react";
import { Award, Users, Globe, TrendingUp, ShieldCheck, Package } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: ShieldCheck,
      title: "Quality Assurance",
      description: "Rigorous supplier vetting and ISO-certified quality management systems"
    },
    {
      icon: Globe,
      title: "Global Network",
      description: "Partnerships with certified manufacturers across 20+ countries"
    },
    {
      icon: TrendingUp,
      title: "Reliability",
      description: "99.2% on-time delivery rate and transparent supply chain tracking"
    },
    {
      icon: Package,
      title: "Inventory Management",
      description: "Strategic warehousing for faster fulfillment of urgent orders"
    }
  ];

  const certifications = [
    { name: "ISO 9001:2015", description: "Quality Management" },
    { name: "ISO 13485:2016", description: "Medical Devices QMS" },
    { name: "FDA Registered", description: "U.S. Regulatory Compliance" },
    { name: "CE Marking", description: "European Conformity" },
    { name: "DUNS Registered", description: "Government Procurement" },
    { name: "CAGE Code", description: "Federal Contracting" }
  ];

  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="bg-gradient-to-b from-gray-50 to-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About MedSupply Pro
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Connecting healthcare institutions with certified medical suppliers worldwide through procurement-friendly processes and uncompromising quality standards.
          </p>
        </div>
      </div>

      {/* Company Overview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Our Mission
            </h2>
            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                Since 2015, MedSupply Pro has been the trusted bridge between healthcare providers and world-class medical suppliers. We understand that procurement officers need more than just products—they need reliability, compliance, and transparent pricing.
              </p>
              <p>
                Our curated network of ISO-certified manufacturers ensures every product meets stringent quality standards, while our streamlined RFQ process respects your procurement timelines and budget constraints.
              </p>
              <p>
                Whether you're a 50-bed clinic or a 500-bed hospital system, we provide the same white-glove service and institutional-grade pricing.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80"
              alt="Medical supply warehouse"
              className="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Sets Us Apart
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built on principles that matter to procurement professionals
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow">
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                  <value.icon className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Quality Standards & Compliance
          </h2>
          <p className="text-xl text-gray-600">
            Full regulatory compliance for domestic and international procurement
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div key={index} className="bg-white border-2 border-gray-100 rounded-xl p-6 text-center hover:border-blue-200 transition-colors">
              <Award className="w-10 h-10 text-blue-600 mx-auto mb-4" />
              <h3 className="font-bold text-gray-900 mb-1">{cert.name}</h3>
              <p className="text-sm text-gray-600">{cert.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Leadership (Optional) */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Leadership Team
            </h2>
            <p className="text-xl text-gray-600">
              Industry veterans with decades of healthcare procurement experience
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {["CEO & Founder", "VP of Procurement", "Director of Quality"].map((role, index) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4"></div>
                <h3 className="font-bold text-gray-900 text-lg mb-1">Leadership Member</h3>
                <p className="text-gray-600">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">500+</div>
            <div className="text-gray-600 font-medium">Healthcare Clients</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">20+</div>
            <div className="text-gray-600 font-medium">Countries Served</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">99.2%</div>
            <div className="text-gray-600 font-medium">On-Time Delivery</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">24h</div>
            <div className="text-gray-600 font-medium">Quote Response</div>
          </div>
        </div>
      </div>
    </div>
  );
}