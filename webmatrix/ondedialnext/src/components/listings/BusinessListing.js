"use client";
import { CreditCard, Wallet, Banknote, Bitcoin } from "lucide-react";

const paymentOptions = [
  { name: "Credit Card", icon: CreditCard, color: "#0070BA" }, // Blue
  { name: "Wallet", icon: Wallet, color: "#2E8B57" }, // Green
  { name: "Cash", icon: Banknote, color: "#28a745" }, // Cash green
  { name: "Crypto", icon: Bitcoin, color: "#f7931a" }, // Bitcoin orange
];

import Link from "next/link";
import React, { useState } from "react";
import {
  MapPin,
  Star,
  Globe,
  Phone,
  Share2,
  MessageCircle,
  Mail,
  ExternalLink,
  ChevronDown,
  Facebook,
  Twitter,
  Linkedin,
} from "lucide-react";

const BusinessListing = () => {
  const [activeTab, setActiveTab] = useState("Description");

  // This would come from API in real implementation
  const businessData = {
    name: "Sumitomo Real Estate Sales Co",
    address: "805 Third Ave, New York City, 10022, USA",
    rating: 3.3,
    reviewCount: 63,
    isPremium: true,
    description: `Sumitomo Real Estate Sales Co, a prominent affiliate of the Sumitomo Group, represents a staple of excellence and innovation in the real estate industry. Established in 1983, the company has emerged as a stalwart pillar of Japan's real estate market, embodying the ethos of the Sumitomo brand—one that is steeped in a legacy of trust, quality, and customer-centric services. With its headquarters situated in Tokyo, Sumitomo Real Estate Sales Co operates a vast network of offices across Japan, making it a significant player in the domestic real estate sector. For over four decades, the company has developed a diversified portfolio of real estate solutions catering to an extensive array of client needs—from residential and commercial markets to innovative property management solutions. The company's core offerings include the sale and management of residential and commercial properties, real estate consulting, and market analysis services. With a focus on sustainable development and innovation, Sumitomo Real Estate Sales Co aims to provide environments that enhance value and optimize the quality of life for businesses and residents alike.

At the heart of its operations is a commitment to sustainable development, where the company continuously invests in eco-friendly technologies and construction methodologies to align with global carbon-neutral goals. This dedication ensures that properties developed by Sumitomo Real Estate are not only market leaders in design and functionality but also in environmental responsibility. The company's residential properties, ranging from luxury apartments to family homes, showcase a blend of traditional Japanese architecture with modern living sensibilities, appealing to a broad spectrum of clientele.`,
    services: [
      "Property Sales",
      "Real Estate Consulting",
      "Property Management",
      "Market Analysis",
      "Leasing Services",
    ],
    socialMedia: {
      facebook: "#",
      twitter: "#",
      linkedin: "#",
    },
    paymentOptions: [
      { name: "Bank Transfer", icon: "🏦" },
      { name: "Credit Card", icon: "💳" },
      { name: "Cash", icon: "💵" },
      { name: "Financing Options", icon: "🏗️" },
    ],
    quickInfo: {
      summary:
        "Sumitomo Real Estate Sales Co offers a wide range of real estate services in Japan, including property sales, management, and consulting. Established in 1983, it's a key player in the industry with a focus on innovation and sustainable development.",
      yearEstablished: "1983",
      totalEmployees: "25 - 100",
      products:
        "Residential Properties, Commercial Properties, Luxury Apartments, Office Spaces",
      brands: "Sumitomo Realty, Shiodome City Center, Atrium Realty",
      revenue: "$10 - 50M",
      associations:
        "Japan Real Estate Institute, Tokyo Association of Real Estate Appraisers",
      features:
        "Expert Real Estate Consulting, Comprehensive Property Management, Global Service Radius, Sustainable Development Initiatives, Advanced Real Estate Technology",
    },
  };

  const categories = [
    { name: "Finance", icon: "💰" },
    { name: "Restaurants", icon: "🍽️" },
    { name: "Doctors", icon: "👨‍⚕️" },
    { name: "Lawyers", icon: "⚖️" },
    { name: "Construction", icon: "🏗️" },
    { name: "Automotive", icon: "🚗" },
    { name: "Dentists", icon: "🦷" },
  ];

  const cities = [
    "Alabama",
    "Alaska",
    "Arizona",
    "Arkansas",
    "California",
    "Colorado",
    "Connecticut",
    "Delaware",
    "Florida",
    "Georgia",
  ];

  const tabs = ["Description", "Services", "Photo", "Reviews"];

  const renderTabContent = () => {
    switch (activeTab) {
      case "Description":
        return (
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                More About Business
              </h3>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {businessData.description}
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Services
              </h3>
              <div className="flex flex-wrap gap-3">
                {businessData.services.map((service, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors cursor-pointer"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Social Media
              </h3>
              <div className="flex ">
                {/* Facebook */}
                <a
                  href={businessData.socialMedia.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center p-4  "
                >
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-2">
                    <Facebook className="text-white" size={20} />
                  </div>
                  <span className="text-sm text-gray-700 font-bold">
                    Facebook
                  </span>
                </a>

                {/* Twitter */}
                <a
                  href={businessData.socialMedia.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center p-4 "
                >
                  <div className="w-12 h-12 bg-blue-400 rounded-lg flex items-center justify-center mb-2">
                    <Twitter className="text-white" size={20} />
                  </div>
                  <span className="text-sm text-gray-700 font-bold">
                    Twitter
                  </span>
                </a>

                {/* LinkedIn */}
                <a
                  href={businessData.socialMedia.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center p-4"
                >
                  <div className="w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center mb-2">
                    <Linkedin className="text-white" size={20} />
                  </div>
                  <span className="text-sm text-gray-700 font-bold">
                    LinkedIn
                  </span>
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Payment Options
              </h3>
              <div className="flex flex-wrap gap-6">
                {paymentOptions.map((option, index) => {
                  const Icon = option.icon;
                  return (
                    <div
                      key={index}
                      className="flex flex-col items-center cursor-pointer hover:opacity-80 transition-opacity"
                    >
                      <Icon
                        className="w-8 h-8 mb-1"
                        color={option.color}
                        fill={option.color}
                      />
                      <span className="text-sm font-bold text-gray-700">
                        {option.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Quick Information
              </h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Business summary
                  </h4>
                  <p className="text-gray-700">
                    {businessData.quickInfo.summary}
                  </p>
                </div>

                <div className="flex flex-col">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      Year of Establishment
                    </h4>
                    <p className="text-gray-700">
                      {businessData.quickInfo.yearEstablished}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2 mt-5">
                      Total Employee
                    </h4>
                    <p className="text-gray-700">
                      {businessData.quickInfo.totalEmployees}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Products</h4>
                  <p className="text-gray-700">
                    {businessData.quickInfo.products}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Brands</h4>
                  <p className="text-gray-700">
                    {businessData.quickInfo.brands}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Revenue</h4>
                  <p className="text-gray-700">
                    {businessData.quickInfo.revenue}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Associations
                  </h4>
                  <p className="text-gray-700">
                    {businessData.quickInfo.associations}
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Features</h4>
                  <p className="text-gray-700">
                    {businessData.quickInfo.features}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      case "Services":
        return (
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              Our Services
            </h3>
            <div className="grid gap-4">
              {businessData.services.map((service, index) => (
                <div
                  key={index}
                  className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors cursor-pointer"
                >
                  <h4 className="font-semibold text-gray-900">{service}</h4>
                </div>
              ))}
            </div>
          </div>
        );
      case "Photo":
        return (
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Photos</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-300 transition-colors cursor-pointer"
                >
                  <span className="text-gray-500">Photo {i}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case "Reviews":
        return (
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              Reviews ({businessData.reviewCount})
            </h3>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex text-yellow-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">User {i}</span>
                  </div>
                  <p className="text-gray-700">
                    Great service and professional team. Highly recommended for
                    real estate needs.
                  </p>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <div className="text-sm text-gray-600">
            <span className="hover:text-blue-600 cursor-pointer">Home</span>
            <span className="mx-2">/</span>
            <span className="font-medium">{businessData.name}</span>
          </div>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-8">
            {/* Business Header */}
            <div className="bg-white  border border-gray-300 rounded-md mt-6  p-6 mb-6">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Business Image */}
                <div className="flex-shrink-0 w-[260px] h-[170px] overflow-hidden bg-[#f5f5f5]">
                  <img
                    src="https://backend.onedialusa.com/assets/img/listing/sumitomo_real_estate_sales_co.jpg"
                    alt="Example"
                    className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-[1.03]"
                  />
                </div>

                {/* Business Info */}
                <div className="flex-1">
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                    {businessData.name}
                  </h1>

                  <div className="flex items-start text-gray-600 mb-4">
                    <MapPin className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{businessData.address}</span>
                  </div>

                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center gap-2">
                      <div className="bg-green-500 text-white px-2 py-1 rounded text-sm flex items-center font-bold">
                        <span>{businessData.rating}</span>
                        <Star className="w-3 h-3 ml-1 fill-current" />
                      </div>
                      <span className="text-sm text-gray-600">
                        {businessData.reviewCount} Reviews
                      </span>
                      {businessData.isPremium && (
                        <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded text-xs font-medium">
                          ⭐ Premium
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    <button className="bg-blue-600 cursor-pointer hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors text-sm">
                      <Globe className="w-4 h-4" />
                      Website
                    </button>
                    <button className="bg-green-600 cursor-pointer hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors text-sm">
                      <Phone className="w-4 h-4" />
                      Call Now
                    </button>
                    <button className="bg-blue-600 cursor-pointer hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors text-sm">
                      <Share2 className="w-4 h-4" />
                      Share
                    </button>
                    <button className="bg-green-600 cursor-pointer hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors text-sm">
                      <MessageCircle className="w-4 h-4" />
                      Chat
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white  border border-gray-300 rounded-md mt-6 ">
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8 px-6">
                  {tabs.map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`py-4 px-1 border-b-2 font-bold text-black text-sm transition-colors ${
                        activeTab === tab
                          ? "border-blue-500 text-blue-600"
                          : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Tab Content */}
              <div className="p-6">{renderTabContent()}</div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4 mt-6 lg:mt-0 space-y-6">
            <div className="block">
              <a href="#" className="block rounded-[5px]">
                <img
                  src="/img/post_banner.avif"
                  alt="Post Property Banner"
                  className="w-full rounded-[5px]"
                />
              </a>
            </div>
            <div className="max-w-[700px] bg-gradient-to-br from-[#0071bc] to-[#00aaff] text-white p-[30px_20px] text-center flex justify-center items-center flex-col mt-[25px] rounded-[5px]">
              <img
                src="https://cdn-icons-png.flaticon.com/512/888/888879.png"
                alt="Banner Icon"
                className="w-[80px] h-[80px] mb-[20px]"
              />

              <h2 className="text-[20px] mb-[10px] font-semibold">
                Your Title Here
              </h2>

              <p className="text-[16px] mb-[25px] text-white">
                Your description text goes here.
              </p>

              <Link
                href="#"
                className="bg-[#ffc107] text-[#333] px-[30px] py-[12px] font-semibold text-[15px] no-underline rounded-[5px] shadow-md transition-colors duration-300 ease-in-out hover:bg-[#e6ac00]"
              >
                Call to Action
              </Link>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 px-4 py-3 rounded-lg flex items-center gap-3 transition-colors">
                <Mail className="w-5 h-5" />
                <span className="font-medium">Send Enquiry</span>
              </button>
              <button className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 px-4 py-3 rounded-lg flex items-center gap-3 transition-colors">
                <Share2 className="w-5 h-5" />
                <span className="font-medium">Share</span>
              </button>
              <button className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 px-4 py-3 rounded-lg flex items-center gap-3 transition-colors">
                <Star className="w-5 h-5" />
                <span className="font-medium">Tap to rate</span>
              </button>
              <button className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 px-4 py-3 rounded-lg flex items-center gap-3 transition-colors">
                <ExternalLink className="w-5 h-5" />
                <span className="font-medium">Visit Website</span>
              </button>
            </div>

            {/* Browse by Categories */}
            <div className="bg-white   border border-gray-300 rounded-md mt-6 overflow-hidden">
              <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                <h3 className="font-semibold text-gray-900">
                  Browse by Categories
                </h3>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {categories.map((category, index) => (
                  <a
                    key={index}
                    href="#"
                    className="flex items-center px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition-colors"
                  >
                    <span className="text-lg mr-3">{category.icon}</span>
                    <span className="text-gray-700">{category.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Browse by Cities */}
            <div className="bg-white rounded-md  border border-gray-300  mt-6 overflow-hidden">
              <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                <h3 className="font-semibold text-gray-900">
                  Browse by Cities
                </h3>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {cities.map((city, index) => (
                  <a
                    key={index}
                    href="#"
                    className="block px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition-colors text-gray-700"
                  >
                    {city}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessListing;
