import React, { useState } from "react";
import { RFQ } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Loader2 } from "lucide-react";

export default function RFQForm({ onSuccess, productCategory }) {
  const [formData, setFormData] = useState({
    company_name: "",
    contact_person: "",
    email: "",
    phone: "",
    organization_type: "",
    product_category: productCategory || "",
    quantity: "",
    incoterms: "",
    destination: "",
    target_date: "",
    notes: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await RFQ.create(formData);
      setIsSuccess(true);
      
      if (onSuccess) {
        setTimeout(() => onSuccess(), 2000);
      }
    } catch (error) {
      console.error("Error submitting RFQ:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Quote Request Received</h3>
        <p className="text-gray-600">Our team will review your requirements and respond within 24 hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="company_name">Company Name *</Label>
          <Input
            id="company_name"
            required
            value={formData.company_name}
            onChange={(e) => handleChange("company_name", e.target.value)}
            placeholder="Your company name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact_person">Contact Person</Label>
          <Input
            id="contact_person"
            value={formData.contact_person}
            onChange={(e) => handleChange("contact_person", e.target.value)}
            placeholder="Your name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email Address *</Label>
          <Input
            id="email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="email@company.com"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number *</Label>
          <Input
            id="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            placeholder="+1 (555) 000-0000"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="organization_type">Organization Type</Label>
          <Select value={formData.organization_type} onValueChange={(val) => handleChange("organization_type", val)}>
            <SelectTrigger>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="hospital">Hospital</SelectItem>
              <SelectItem value="clinic">Clinic</SelectItem>
              <SelectItem value="government">Government Agency</SelectItem>
              <SelectItem value="distributor">Distributor</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="product_category">Product Category</Label>
          <Input
            id="product_category"
            value={formData.product_category}
            onChange={(e) => handleChange("product_category", e.target.value)}
            placeholder="e.g., Surgical Gloves"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="quantity">Estimated Quantity</Label>
          <Input
            id="quantity"
            value={formData.quantity}
            onChange={(e) => handleChange("quantity", e.target.value)}
            placeholder="e.g., 10,000 units"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="incoterms">Incoterms</Label>
          <Select value={formData.incoterms} onValueChange={(val) => handleChange("incoterms", val)}>
            <SelectTrigger>
              <SelectValue placeholder="Select Incoterms" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="EXW">EXW - Ex Works</SelectItem>
              <SelectItem value="FOB">FOB - Free on Board</SelectItem>
              <SelectItem value="CIF">CIF - Cost, Insurance & Freight</SelectItem>
              <SelectItem value="DDP">DDP - Delivered Duty Paid</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="destination">Delivery Destination</Label>
          <Input
            id="destination"
            value={formData.destination}
            onChange={(e) => handleChange("destination", e.target.value)}
            placeholder="City, Country"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="target_date">Target Delivery Date</Label>
          <Input
            id="target_date"
            type="date"
            value={formData.target_date}
            onChange={(e) => handleChange("target_date", e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Additional Requirements</Label>
        <Textarea
          id="notes"
          value={formData.notes}
          onChange={(e) => handleChange("notes", e.target.value)}
          placeholder="Please specify any certifications, quality standards, packaging requirements, or other details..."
          rows={4}
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 text-base font-semibold"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Submitting Request...
          </>
        ) : (
          "Submit Quote Request"
        )}
      </Button>

      <p className="text-xs text-gray-500 text-center">
        By submitting this form, you agree to our terms and privacy policy.
        Our procurement team will respond within 24 business hours.
      </p>
    </form>
  );
}