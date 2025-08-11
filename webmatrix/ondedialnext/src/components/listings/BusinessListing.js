
import { CreditCard, Wallet, Banknote, Bitcoin } from "lucide-react";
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
  Facebook,
  Twitter,
  Linkedin,
} from "lucide-react";
import ProductReview from "./ProductReview ";
import PhotoSlider from "./PhotoSlider";
import { convertToTitle } from "@/utils";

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

const paymentIconMap = {
  "Credit Card": { icon: CreditCard, color: "#0070BA" },
  Wallet: { icon: Wallet, color: "#2E8B57" },
  Cash: { icon: Banknote, color: "#28a745" },
  Crypto: { icon: Bitcoin, color: "#f7931a" },
};

const BusinessListing = ({ data, baseURL, slug }) => {
  const [activeTab, setActiveTab] = useState("Description");

  const listing = data?.listing_content?.[0] || {};
  const services = listing.services
    ? listing.services.split(",").map((s) => s.trim())
    : [];
  const payments = listing.payment_options
    ? listing.payment_options.split(",").map((p) => p.trim())
    : [];

  const title = convertToTitle(listing.title);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-0.5">
          <div className="text-sm text-gray-600">
            <span className="hover:text-blue-600 cursor-pointer">Home</span>
            <span className="mx-2">/</span>
            <span className="font-medium">{title}</span>
          </div>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-8">
            {/* Business Header */}
            <div className="bg-white border border-gray-300 rounded-md mt-6 p-6 mb-6">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Business Image */}
                <div className="flex-shrink-0 w-[260px] h-[170px] overflow-hidden bg-[#f5f5f5]">
                  <img
                    src={baseURL + data.feature_image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-[1.03]"
                  />
                </div>

                {/* Business Info */}
                <div className="flex-1">
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                    {title}
                  </h1>

                  <div className="flex items-start text-gray-600 mb-4">
                    <MapPin className="w-4 h-4 mr-2 mt-0.5 text-[#007bff]" />
                    <span className="text-sm">
                      {listing.address || "No address available"}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center gap-2">
                      <div className="bg-[#058a07] text-white px-3 py-1.5 rounded text-sm flex items-center font-bold">
                        <span>
                          {data.average_rating !== "0"
                            ? data.average_rating
                            : 4.2}
                        </span>
                        <Star className="w-3 h-3 ml-1 fill-current" />
                      </div>
                      <span className="text-sm text-gray-600">
                        {listing.reviews?.length || 42} Reviews
                      </span>
                      {listing.premium === 1 && (
                        <span className="text-[#ffa500] px-2 py-1 rounded text-[15px] font-bold">
                          ⭐ Premium
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    {listing.website && (
                      <a
                        href={
                          listing.website.startsWith("http")
                            ? listing.website
                            : `http://${listing.website}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors text-sm"
                      >
                        <Globe className="w-4 h-4" />
                        Website
                      </a>
                    )}
                    {listing.phone && (
                      <a
                        href={`tel:${listing.phone}`}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors text-sm"
                      >
                        <Phone className="w-4 h-4" />
                        Call Now
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div>
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8 px-6">
                  {["Description", "Services", "Photo", "Reviews"]
                    .filter((tab) => {
                      if (tab === "Description" && !listing.description)
                        return false;
                      if (tab === "Services" && services.length === 0)
                        return false;
                      return true;
                    })
                    .map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-1 border-b-2 font-bold text-black text-sm ${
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
              <div className="space-y-8">
                {listing.description && (
                  <div className="bg-white border border-gray-300 rounded-md mt-6 p-6 mb-6">
                    <h3 className="text-xl font-semibold mb-4">
                      More About Business
                    </h3>
                    <p className="text-gray-700 whitespace-pre-line">
                      {listing.description}
                    </p>
                  </div>
                )}

                {services.length > 0 && (
                  <div className="bg-white border border-gray-300 rounded-md mt-6 p-6 mb-6">
                    <h3 className="text-xl font-semibold mb-6">Services</h3>
                    <div className="flex flex-wrap gap-3">
                      {services.map((service, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-2 bg-gray-100 rounded-full text-sm"
                        >
                          {service}
                        </span>
                      ))}
                    </div>

                    {/* Social Media */}
                    <hr className="my-4" />
                    <h3 className="text-xl font-semibold mb-3">Social Media</h3>
                    <div className="flex">
                      {listing.facebook && (
                        <a
                          href={listing.facebook}
                          target="_blank"
                          className="p-4 flex flex-col items-center"
                        >
                          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-2">
                            <Facebook className="text-white" size={20} />
                          </div>
                          <span className="text-sm font-bold">Facebook</span>
                        </a>
                      )}
                      {listing.twitter && (
                        <a
                          href={listing.twitter}
                          target="_blank"
                          className="p-4 flex flex-col items-center"
                        >
                          <div className="w-12 h-12 bg-blue-400 rounded-lg flex items-center justify-center mb-2">
                            <Twitter className="text-white" size={20} />
                          </div>
                          <span className="text-sm font-bold">Twitter</span>
                        </a>
                      )}
                      {listing.linkedin && (
                        <a
                          href={listing.linkedin}
                          target="_blank"
                          className="p-4 flex flex-col items-center"
                        >
                          <div className="w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center mb-2">
                            <Linkedin className="text-white" size={20} />
                          </div>
                          <span className="text-sm font-bold">LinkedIn</span>
                        </a>
                      )}
                    </div>

                    {/* Payment Options */}
                    <hr className="my-4" />
                    <h3 className="text-xl font-semibold mb-6">
                      Payment Options
                    </h3>
                    <div className="flex flex-wrap gap-6">
                      {payments.map((method, idx) => {
                        const IconData = paymentIconMap[method] || {};
                        const Icon = IconData.icon;
                        return (
                          <div key={idx} className="flex flex-col items-center">
                            {Icon && (
                              <Icon
                                className="w-8 h-8 mb-1"
                                color={IconData.color}
                              />
                            )}
                            <span className="text-sm font-bold">{method}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Quick Information */}
                {/* <div className="bg-white border border-gray-300 rounded-md mt-6 p-6 mb-6">
                  <h3 className="text-xl font-semibold mb-6">
                    Quick Information
                  </h3>
                  <p>
                    <strong>Year Founded:</strong>{" "}
                    {listing.year_founded || "N/A"}
                  </p>
                  <p>
                    <strong>Employees:</strong>{" "}
                    {listing.employee_count || "N/A"}
                  </p>
                  <p>
                    <strong>Products:</strong> {listing.products || "N/A"}
                  </p>
                  <p>
                    <strong>Brands:</strong> {listing.brands || "N/A"}
                  </p>
                  <p>
                    <strong>Revenue:</strong> {listing.revenue || "N/A"}
                  </p>
                  <p>
                    <strong>Associations:</strong>{" "}
                    {listing.associations || "N/A"}
                  </p>
                </div> */}
                {listing.features && (
                  <>
                    <hr className="border-0 h-[1px] bg-gray-100 my-1" />
                    <div className=" bg-white  border border-gray-300 rounded-md mt-1  p-6 mb-6">
                      <h3 className="text-xl font-semibold text-gray-900 mb-6">
                        Quick Information
                      </h3>
                      <div className="space-y-6">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">
                            Business summary
                          </h4>
                          <p className="text-gray-700">
                            {listing.quickInfo.summary}
                          </p>
                        </div>
                        <div className="flex flex-col">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">
                              Year of Establishment
                            </h4>
                            <p className="text-gray-700">
                              {listing.quickInfo.yearEstablished}
                            </p>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2 mt-5">
                              Total Employee
                            </h4>
                            <p className="text-gray-700">
                              {listing.quickInfo.totalEmployees}
                            </p>
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">
                            Products
                          </h4>
                          <p className="text-gray-700">
                            {listing.quickInfo.products}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">
                            Brands
                          </h4>
                          <p className="text-gray-700">
                            {listing.quickInfo.brands}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">
                            Revenue
                          </h4>
                          <p className="text-gray-700">
                            {listing.quickInfo.revenue}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">
                            Associations
                          </h4>
                          <p className="text-gray-700">
                            {listing.quickInfo.associations}
                          </p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">
                            Features
                          </h4>
                          <p className="text-gray-700">
                            {listing.quickInfo.features}
                          </p>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* Photos & Reviews */}
                <div className="bg-white border border-gray-300 rounded-md mt-6 p-6 mb-6">
                  <PhotoSlider baseUrl={baseURL} singleListingData={listing} />
                </div>
                <ProductReview />
              </div>
            </div>
          </div>
          {/* Right Sidebar */}
          <div className="lg:col-span-4 mt-6 lg:mt-5 space-y-6">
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
