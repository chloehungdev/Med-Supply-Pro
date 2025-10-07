import React from "react";
import RFQForm from "../components/shared/RFQForm";
import { CheckCircle, Clock, Shield, Headphones } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function RequestQuote() {
  const navigate = useNavigate();

  const benefits = [
    {
      icon: Clock,
      title: "24-Hour Response",
      description: "Receive detailed quotes within one business day"
    },
    {
      icon: Shield,
      title: "No Obligation",
      description: "Free quotes with no commitment required"
    },
    {
      icon: CheckCircle,
      title: "Transparent Pricing",
      description: "Clear breakdown of costs and MOQ requirements"
    },
    {
      icon: Headphones,
      title: "Dedicated Support",
      description: "Personal account manager for your procurement needs"
    }
  ];

  const handleSuccess = () => {
    setTimeout(() => {
      navigate(createPageUrl("Home"));
    }, 3000);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Request a Quote
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tell us your requirements and we'll provide a tailored quote with competitive pricing and fast lead times
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                <benefit.icon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm mb-1">{benefit.title}</h3>
              <p className="text-xs text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Quote Request Form</h2>
            <p className="text-gray-600">Please provide as much detail as possible to help us prepare an accurate quote</p>
          </div>
          <RFQForm onSuccess={handleSuccess} />
        </div>

        {/* Additional Info */}
        <div className="mt-12 bg-blue-50 rounded-2xl p-8 border border-blue-100">
          <h3 className="text-xl font-bold text-gray-900 mb-4">What Happens Next?</h3>
          <ol className="space-y-4">
            <li className="flex items-start gap-4">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <div>
                <div className="font-semibold text-gray-900">Request Received</div>
                <div className="text-gray-600 text-sm">Our team reviews your requirements within 2 hours</div>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <div>
                <div className="font-semibold text-gray-900">Quote Preparation</div>
                <div className="text-gray-600 text-sm">We prepare detailed pricing with delivery estimates and compliance documentation</div>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <div>
                <div className="font-semibold text-gray-900">Quote Delivery</div>
                <div className="text-gray-600 text-sm">Receive comprehensive quote via email within 24 hours</div>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">4</div>
              <div>
                <div className="font-semibold text-gray-900">Follow-Up & Support</div>
                <div className="text-gray-600 text-sm">Your account manager will answer questions and finalize your order</div>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}