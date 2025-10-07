
import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { FileText, CheckCircle } from "lucide-react";

export default function Products() {
  const categories = [
    {
      name: "Personal Protective Equipment",
      description: "Comprehensive PPE solutions for frontline healthcare workers",
      products: ["Nitrile gloves", "N95 respirators", "Surgical masks", "Face shields", "Isolation gowns", "Protective eyewear"],
      image: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=800&q=80",
      compliance: ["ISO 13485", "FDA 510(k)", "CE Marked"]
    },
    {
      name: "Surgical Instruments",
      description: "Precision-engineered tools for surgical procedures",
      products: ["Scalpels & blades", "Forceps & clamps", "Scissors", "Retractors", "Needle holders", "Surgical trays"],
      image: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80", // Updated image URL
      compliance: ["FDA Approved", "ISO 9001", "Medical Grade"]
    },
    {
      name: "Diagnostic Equipment",
      description: "Testing and monitoring devices for patient assessment",
      products: ["Blood pressure monitors", "Pulse oximeters", "Thermometers", "Stethoscopes", "ECG machines", "Glucose meters"],
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
      compliance: ["CE Marked", "FDA Registered", "Calibrated"]
    },
    {
      name: "Patient Care Supplies",
      description: "Essential products for patient comfort and care",
      products: ["Hospital beds", "IV stands", "Wheelchairs", "Patient gowns", "Bedding sets", "Hygiene products"],
      image: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=800&q=80",
      compliance: ["Medical Grade", "Fire Retardant", "Hypoallergenic"]
    },
    {
      name: "Laboratory Supplies",
      description: "High-quality consumables for clinical laboratories",
      products: ["Test tubes", "Pipettes", "Petri dishes", "Specimen containers", "Lab coats", "Safety equipment"],
      image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&q=80",
      compliance: ["ISO 9001", "Quality Assured", "Sterile Options"]
    },
    {
      name: "Sterilization & Sanitation",
      description: "Infection control and facility hygiene solutions",
      products: ["Autoclaves", "UV sterilizers", "Disinfectants", "Hand sanitizers", "Surface cleaners", "Waste disposal"],
      image: "https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=800&q=80",
      compliance: ["EPA Registered", "Hospital Grade", "Broad Spectrum"]
    },
    {
      name: "Emergency & Trauma Supplies",
      description: "Critical care products for emergency departments",
      products: ["Trauma kits", "Defibrillators", "Emergency bags", "Splints", "Bandages", "Emergency medications"],
      image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?w=800&q=80",
      compliance: ["FDA Approved", "Military Grade", "Quick Deploy"]
    },
    {
      name: "Rehabilitation Equipment",
      description: "Physical therapy and rehabilitation tools",
      products: ["Exercise bands", "Therapy balls", "Walking aids", "Resistance equipment", "Balance tools", "Heat/cold therapy"],
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
      compliance: ["Medical Grade", "Durable", "Patient Safe"]
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="bg-gradient-to-b from-gray-50 to-white py-20 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Product Categories
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Comprehensive medical supply solutions backed by ISO certification and institutional pricing
          </p>
          <Link to={createPageUrl("RequestQuote")}>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white h-12 px-8 text-base font-semibold">
              <FileText className="w-5 h-5 mr-2" />
              Request Custom Quote
            </Button>
          </Link>
        </div>
      </div>

      {/* MOQ Note */}
      <div className="bg-blue-50 border-y border-blue-100 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3 text-center">
            <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Volume Pricing Available:</span> MOQ requirements vary by category. Tiered pricing starts at 1,000 units with additional discounts at 5K, 10K, and 50K+ units.
            </p>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-16">
          {categories.map((category, index) => (
            <div
              key={index}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <div className="space-y-4 mb-6">
                  <div className="flex flex-wrap gap-2">
                    {category.compliance.map((cert, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">
                        {cert}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    {category.name}
                  </h2>
                  <p className="text-lg text-gray-600">{category.description}</p>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Available Products:</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {category.products.map((product, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        {product}
                      </div>
                    ))}
                  </div>
                </div>

                <Link to={createPageUrl("RequestQuote")}>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    <FileText className="w-4 h-4 mr-2" />
                    Request Quote for This Category
                  </Button>
                </Link>
              </div>

              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <div className="aspect-video rounded-2xl overflow-hidden shadow-xl">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Can't Find What You Need?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Our procurement team can source specialized medical supplies beyond these categories
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={createPageUrl("RequestQuote")}>
              <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white h-12 px-8 text-base font-semibold">
                <FileText className="w-5 h-5 mr-2" />
                Request Custom Quote
              </Button>
            </Link>
            <Link to={createPageUrl("Contact")}>
              <Button variant="outline" className="w-full sm:w-auto h-12 px-8 text-base font-semibold border-2">
                Contact Our Team
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
