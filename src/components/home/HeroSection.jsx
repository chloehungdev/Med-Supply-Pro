import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { FileText, ArrowRight, CheckCircle } from "lucide-react";

export default function HeroSection() {
  const benefits = [
    "ISO-certified suppliers",
    "DUNS & CAGE ready",
    "Fast lead times",
    "Institutional pricing"
  ];

  return (
    <div className="relative bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full text-sm font-medium text-blue-700">
              <CheckCircle className="w-4 h-4" />
              Trusted by 500+ Healthcare Institutions
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight">
              Trusted Medical Supplies for Hospitals & Government Buyers
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              Compliance-ready products, institutional pricing, and procurement-friendly RFQs for healthcare facilities worldwide.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-2 text-gray-700">
                  <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-3 h-3 text-blue-600" />
                  </div>
                  <span className="text-sm font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to={createPageUrl("RequestQuote")}>
                <Button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white h-14 px-8 text-base font-semibold shadow-lg hover:shadow-xl transition-all">
                  <FileText className="w-5 h-5 mr-2" />
                  Request a Quote
                </Button>
              </Link>
              <Link to={createPageUrl("Products")}>
                <Button variant="outline" className="w-full sm:w-auto h-14 px-8 text-base font-semibold border-2 hover:bg-gray-50">
                  Browse Products
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Right: Image */}
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=800&q=80"
                alt="Medical supplies warehouse"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating stats card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">24h</div>
                  <div className="text-sm text-gray-600">Quote Response</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}