
import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function ProductCategories() {
  const categories = [
    {
      name: "Personal Protective Equipment",
      description: "Gloves, masks, gowns, and face shields",
      image: "https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&q=80",
      highlight: "ISO 13485"
    },
    {
      name: "Surgical Instruments",
      description: "Precision tools for medical procedures",
      image: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=600&q=80", // Updated image URL
      highlight: "FDA Approved"
    },
    {
      name: "Diagnostic Equipment",
      description: "Testing and monitoring devices",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80",
      highlight: "CE Marked"
    },
    {
      name: "Patient Care Supplies",
      description: "Bedding, hygiene, and comfort products",
      image: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=600&q=80",
      highlight: "Bulk Pricing"
    },
    {
      name: "Laboratory Supplies",
      description: "Testing materials and consumables",
      image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&q=80",
      highlight: "Quality Assured"
    },
    {
      name: "Sterilization & Sanitation",
      description: "Disinfectants and sterilization equipment",
      image: "https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=600&q=80",
      highlight: "EPA Registered"
    }
  ];

  return (
    <div className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Product Categories
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive medical supply solutions for every department
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4">
                  <div className="px-3 py-1 bg-white rounded-full text-xs font-semibold text-blue-600 shadow-md">
                    {category.highlight}
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {category.name}
                </h3>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <Link to={createPageUrl("RequestQuote")}>
                  <Button
                    variant="ghost"
                    className="w-full justify-between group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors"
                  >
                    Request Quote
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to={createPageUrl("Products")}>
            <Button variant="outline" size="lg" className="border-2">
              View All Categories
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
