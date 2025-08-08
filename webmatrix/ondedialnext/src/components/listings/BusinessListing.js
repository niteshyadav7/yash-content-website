import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Globe,
  Share2,
  MessageCircle,
  Star,
  Mail,
  Send,
  ExternalLink,
  Facebook,
  Twitter,
  Linkedin,
  CreditCard,
  DollarSign,
  CheckCircle,
} from "lucide-react";

const BusinessListing = ({ data }) => {
  const [activeTab, setActiveTab] = useState("description");

  if (!data || !data.listing_content || data.listing_content.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading business information...</p>
        </div>
      </div>
    );
  }

  const listing = data.listing_content[0];
  const vendor = data.vendor;

  const tabs = [
    { id: "description", label: "Description" },
    { id: "services", label: "Services" },
    { id: "photo", label: "Photo" },
    { id: "reviews", label: "Reviews" },
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  const formatAddress = () => {
    const parts = [];
    if (listing.address) parts.push(listing.address);
    return parts.join(", ");
  };

  const mockServices = [
    "Real Estate Development",
    "Property Management",
    "Construction Services",
  ];
  const mockSocialMedia = [
    { name: "Facebook", icon: Facebook, url: listing.facebook },
    { name: "Twitter", icon: Twitter, url: listing.twitter },
    { name: "LinkedIn", icon: Linkedin, url: listing.linkedin },
  ];

  const mockPaymentOptions = [
    { name: "Credit Card", icon: CreditCard },
    { name: "Cash", icon: DollarSign },
    { name: "Check", icon: CheckCircle },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Business Header */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Business Logo/Image */}
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center border">
                    {data.feature_image ? (
                      <img
                        src={`https://backend.onedialusa.com/assets/img/listing//${data?.feature_image}`}
                        alt={listing.title}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      <div className="text-gray-400 text-4xl font-bold">
                        {listing.title?.charAt(0) || "B"}
                      </div>
                    )}
                  </div>
                </div>

                {/* Business Info */}
                <div className="flex-1">
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                    {listing.title}
                  </h1>

                  <div className="flex items-center text-gray-600 mb-3">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{formatAddress()}</span>
                  </div>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center bg-green-100 px-3 py-1 rounded-full">
                      <span className="text-green-800 font-semibold mr-1">
                        {data.average_rating || "4.5"}
                      </span>
                      <div className="flex">
                        {renderStars(Math.round(data.average_rating || 4.5))}
                      </div>
                    </div>

                    <span className="text-gray-600">
                      {data.num_of_reviews} Reviews
                    </span>

                    {listing?.claimed && (
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-medium">
                        ✓ Claimed
                      </span>
                    )}

                    {listing?.verified && (
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-medium">
                        ✓ Verified
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    {listing.website && (
                      <button className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                        <Globe className="w-4 h-4 mr-2" />
                        Website
                      </button>
                    )}

                    {listing.phone && (
                      <button className="flex items-center bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                        <Phone className="w-4 h-4 mr-2" />
                        Call Now
                      </button>
                    )}

                    <button className="flex items-center bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </button>

                    <button className="flex items-center bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Chat
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="bg-white rounded-t-lg shadow-sm">
              <div className="border-b border-gray-200">
                <nav className="-mb-px flex">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-6 py-3 border-b-2 font-medium text-sm transition-colors ${
                        activeTab === tab.id
                          ? "border-blue-500 text-blue-600"
                          : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-b-lg shadow-sm p-6">
              {activeTab === "description" && (
                <div className="space-y-8">
                  {/* More About Business */}
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">
                      More About Business
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                      {listing.description ||
                        "Broad Street Development is a leading real estate development company specializing in creating exceptional residential, commercial, and mixed-use properties in prime urban locations."}
                    </p>
                  </div>

                  {/* Services */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      Services
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {mockServices.map((service, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Social Media */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      Social Media
                    </h3>
                    <div className="flex gap-4">
                      {mockSocialMedia.map((social, index) => (
                        <div key={index} className="text-center">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2 cursor-pointer hover:bg-blue-200 transition-colors">
                            <social.icon className="w-6 h-6 text-blue-600" />
                          </div>
                          <span className="text-sm text-gray-600">
                            {social.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Payment Options */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      Payment Options
                    </h3>
                    <div className="flex gap-4">
                      {mockPaymentOptions.map((payment, index) => (
                        <div key={index} className="text-center">
                          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2">
                            <payment.icon className="w-6 h-6 text-green-600" />
                          </div>
                          <span className="text-sm text-gray-600">
                            {payment.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "photo" && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    Gallery
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[1, 2, 3].map((index) => (
                      <div
                        key={index}
                        className="aspect-video bg-gray-200 rounded-lg overflow-hidden"
                      >
                        <img
                          src={`https://images.pexels.com/photos/323780${index}/pexels-photo-323780${index}.jpeg?auto=compress&cs=tinysrgb&w=400`}
                          alt={`Gallery image ${index}`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform cursor-pointer"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "reviews" && (
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">
                      Customer Reviews
                    </h2>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                      Write a Review
                    </button>
                  </div>

                  {data.reviews && data.reviews.length > 0 ? (
                    <div className="space-y-4">
                      {data.reviews.map((review, index) => (
                        <div
                          key={index}
                          className="border-b border-gray-200 pb-4 last:border-b-0"
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex">
                              {renderStars(review.rating)}
                            </div>
                            <span className="font-medium text-gray-900">
                              {review.name}
                            </span>
                            <span className="text-gray-500 text-sm">
                              {review.date}
                            </span>
                          </div>
                          <p className="text-gray-700">{review.comment}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-gray-500">
                        No reviews yet. Be the first to write a review!
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6 mt-8">
            {/* Boost Visibility */}
            {/* <div className="bg-gradient-to-br from-orange-400 to-pink-500 rounded-lg p-6 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-2">
                  Boost YOUR Visibility
                </h3>
                <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors font-medium">
                  Post Business
                </button>
              </div>
            </div> */}

            {/* Claim Business */}
            {/* <div className="bg-blue-600 rounded-lg p-6 text-white">
              <div className="flex items-center justify-center w-12 h-12 bg-white bg-opacity-20 rounded-lg mb-4">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">
                Claim Your Business Listing Today!
              </h3>
              <button className="bg-yellow-500 text-yellow-900 px-4 py-2 rounded-lg hover:bg-yellow-400 transition-colors font-medium w-full">
                Claim Now
              </button>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessListing;
