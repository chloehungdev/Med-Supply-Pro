import React from "react";
import HeroSection from "../components/home/HeroSection";
import TrustBadges from "../components/shared/TrustBadges";
import ProductCategories from "../components/home/ProductCategories";
import PartnerLogos from "../components/home/PartnerLogos";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { FileText, Download } from "lucide-react";

export default function Home() {
  return (
    <div>
      <HeroSection />
      
      {/* Trust Badges */}
      <div className="bg-white py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TrustBadges />
        </div>
      </div>

      {/* Product Categories */}
      <ProductCategories />

      {/* Partner Logos */}
      <PartnerLogos />

      {/* RFQ CTA Section */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get a Quote?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Tell us your requirements—quantity, delivery window, and destination—and we'll respond with a tailored quote within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={createPageUrl("RequestQuote")}>
              <Button className="w-full sm:w-auto bg-white text-blue-600 hover:bg-gray-50 h-14 px-8 text-base font-semibold shadow-lg">
                <FileText className="w-5 h-5 mr-2" />
                Request a Quote
              </Button>
            </Link>
            <Link to={createPageUrl("GovernmentContracts")}>
              <Button variant="outline" className="w-full sm:w-auto border-2 border-white text-white hover:bg-white/10 h-14 px-8 text-base font-semibold">
                <Download className="w-5 h-5 mr-2" />
                Download Capability Statement
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Procurement Benefits */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Procurement Teams Choose Us
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Tiered Pricing</h3>
              <p className="text-gray-600">Volume discounts that scale with your procurement needs. MOQ requirements available upon request.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">2</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Full Compliance</h3>
              <p className="text-gray-600">ISO 9001, ISO 13485, FDA registration, CE marking, and government contract ready.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">3</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Flexible Terms</h3>
              <p className="text-gray-600">Multiple Incoterms options (EXW, FOB, CIF, DDP) to fit your logistics requirements.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}