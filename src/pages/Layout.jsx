
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { FileText, Phone, Mail, MapPin, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { name: "Home", path: createPageUrl("Home") },
    { name: "Products", path: createPageUrl("Products") },
    { name: "Government Contracts", path: createPageUrl("GovernmentContracts") },
    { name: "About Us", path: createPageUrl("About") },
    { name: "News", path: createPageUrl("Blog") },
    { name: "Contact", path: createPageUrl("Contact") }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <style>{`
        :root {
          --medical-blue: #0066cc;
          --deep-charcoal: #1a1a1a;
          --slate-gray: #64748b;
          --light-gray: #f8fafc;
        }
      `}</style>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to={createPageUrl("Home")} className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-xl font-bold text-gray-900 tracking-tight">MedSupply Pro</div>
                <div className="text-xs text-gray-500 font-medium">Institutional Medical Solutions</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                    isActive(item.path)
                      ? "text-blue-600 bg-blue-50"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-3">
              <Link to={createPageUrl("RequestQuote")}>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all">
                  <FileText className="w-4 h-4 mr-2" />
                  Request Quote
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span className={`w-full h-0.5 bg-gray-900 transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`w-full h-0.5 bg-gray-900 transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`w-full h-0.5 bg-gray-900 transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-4 border-t border-gray-100">
              <nav className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 text-sm font-medium rounded-lg transition-all ${
                      isActive(item.path)
                        ? "text-blue-600 bg-blue-50"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                <Link to={createPageUrl("RequestQuote")} onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full mt-2 bg-blue-600 hover:bg-blue-700 text-white">
                    <FileText className="w-4 h-4 mr-2" />
                    Request Quote
                  </Button>
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold text-white">MedSupply Pro</span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                Trusted medical supplies for hospitals, clinics, and government buyers worldwide.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to={createPageUrl("About")} className="hover:text-blue-400 transition-colors">About Us</Link></li>
                <li><Link to={createPageUrl("Products")} className="hover:text-blue-400 transition-colors">Products</Link></li>
                <li><Link to={createPageUrl("GovernmentContracts")} className="hover:text-blue-400 transition-colors">Government Contracts</Link></li>
                <li><Link to={createPageUrl("Blog")} className="hover:text-blue-400 transition-colors">News & Updates</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-white font-semibold mb-4">Contact</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <Phone className="w-4 h-4 mt-0.5 text-blue-400" />
                  <span>+1 (555) 123-4567</span>
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="w-4 h-4 mt-0.5 text-blue-400" />
                  <span>sales@medsupplypro.com</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-blue-400" />
                  <span>123 Medical Plaza, Suite 500<br/>Houston, TX 77002</span>
                </li>
              </ul>
            </div>

            {/* Compliance */}
            <div>
              <h3 className="text-white font-semibold mb-4">Compliance</h3>
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gray-800 rounded flex items-center justify-center text-blue-400 font-bold">✓</div>
                  <span>ISO 9001:2015</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gray-800 rounded flex items-center justify-center text-blue-400 font-bold">✓</div>
                  <span>ISO 13485:2016</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gray-800 rounded flex items-center justify-center text-blue-400 font-bold">✓</div>
                  <span>FDA Registered</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gray-800 rounded flex items-center justify-center text-blue-400 font-bold">✓</div>
                  <span>CE Marking</span>
                </div>
                <div className="mt-4 text-gray-400">
                  <div>DUNS: 12-345-6789</div>
                  <div>CAGE: 1A2B3</div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
            <div className="text-gray-400">
              © 2024 MedSupply Pro. All rights reserved.
            </div>
            <div className="flex items-center gap-6">
              <Link to="#" className="hover:text-blue-400 transition-colors">Privacy Policy</Link>
              <Link to="#" className="hover:text-blue-400 transition-colors">Terms of Service</Link>
              <span className="text-gray-600">|</span>
              <span className="text-gray-500 text-xs">Developed by Chloe Hung</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
