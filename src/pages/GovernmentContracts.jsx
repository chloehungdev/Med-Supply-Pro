import React from "react";
import { Button } from "@/components/ui/button";
import { Download, FileText, Shield, Award, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function GovernmentContracts() {
  const capabilities = [
    {
      title: "Federal Contracting",
      items: ["GSA Schedule eligible", "DUNS registered (12-345-6789)", "CAGE Code: 1A2B3", "SAM.gov active"]
    },
    {
      title: "Quality Standards",
      items: ["ISO 9001:2015 certified", "ISO 13485:2016 (Medical Devices)", "FDA registered facility", "CE marking for EU compliance"]
    },
    {
      title: "Delivery Capabilities",
      items: ["Nationwide distribution network", "International shipping experience", "Emergency rapid deployment", "Flexible Incoterms (EXW/FOB/CIF/DDP)"]
    },
    {
      title: "Product Range",
      items: ["Personal protective equipment", "Surgical instruments & supplies", "Diagnostic equipment", "Laboratory consumables"]
    }
  ];

  const pastPerformance = [
    { client: "Veterans Affairs Medical Center", project: "PPE Supply Contract", value: "$2.5M", year: "2023" },
    { client: "State Department of Health", project: "Emergency Medical Supplies", value: "$1.8M", year: "2023" },
    { client: "Defense Health Agency", project: "Surgical Instruments", value: "$3.2M", year: "2022" }
  ];

  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="bg-gradient-to-b from-gray-50 to-white py-20 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full text-sm font-medium text-blue-700 mb-6">
            <Shield className="w-4 h-4" />
            Government & Public Sector Contracting
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Federal & State Contract Ready
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            Full compliance documentation, registered vendors, and proven track record with government healthcare agencies
          </p>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white h-14 px-8 text-base font-semibold shadow-lg">
            <Download className="w-5 h-5 mr-2" />
            Download Capability Statement (PDF)
          </Button>
        </div>
      </div>

      {/* Registration & Certifications */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Government Registration & Compliance
            </h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">DUNS Number</h3>
                  <p className="text-gray-600">12-345-6789 (Active & Verified)</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">CAGE Code</h3>
                  <p className="text-gray-600">1A2B3 (DOD Approved)</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">SAM.gov Registration</h3>
                  <p className="text-gray-600">Active entity registration for federal contracting</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">GSA Schedule</h3>
                  <p className="text-gray-600">Eligible for GSA procurement programs</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 rounded-2xl p-8 border-2 border-gray-200">
            <img
              src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80"
              alt="Government contracting"
              className="rounded-xl mb-6"
            />
            <div className="space-y-4">
              <h3 className="font-bold text-gray-900 text-lg">Quality Certifications</h3>
              <div className="grid grid-cols-2 gap-3">
                {["ISO 9001:2015", "ISO 13485:2016", "FDA Registered", "CE Marking"].map((cert, i) => (
                  <div key={i} className="bg-white rounded-lg p-3 text-center border border-gray-200">
                    <Award className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                    <div className="text-xs font-semibold text-gray-900">{cert}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Capabilities */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Core Capabilities
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive solutions for government healthcare procurement
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {capabilities.map((capability, index) => (
              <div key={index} className="bg-white rounded-xl p-6 border-2 border-gray-100 hover:border-blue-200 transition-colors">
                <h3 className="font-bold text-gray-900 mb-4">{capability.title}</h3>
                <ul className="space-y-2">
                  {capability.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Past Performance */}
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Past Performance References
          </h2>
          <div className="space-y-6">
            {pastPerformance.map((project, index) => (
              <div key={index} className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="grid md:grid-cols-4 gap-4 items-center">
                  <div className="md:col-span-2">
                    <h3 className="font-bold text-gray-900 mb-1">{project.client}</h3>
                    <p className="text-gray-600">{project.project}</p>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Contract Value</div>
                    <div className="font-bold text-gray-900">{project.value}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Year Completed</div>
                    <div className="font-bold text-gray-900">{project.year}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500 text-center mt-6">
            Full references and performance evaluation ratings available upon request
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Your Procurement Process?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Request a quote or schedule a consultation with our government contracting team
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={createPageUrl("RequestQuote")}>
              <Button className="w-full sm:w-auto bg-white text-blue-600 hover:bg-gray-50 h-14 px-8 text-base font-semibold shadow-lg">
                <FileText className="w-5 h-5 mr-2" />
                Request Quote
              </Button>
            </Link>
            <Link to={createPageUrl("Contact")}>
              <Button variant="outline" className="w-full sm:w-auto border-2 border-white text-white hover:bg-white/10 h-14 px-8 text-base font-semibold">
                Contact Our Team
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}