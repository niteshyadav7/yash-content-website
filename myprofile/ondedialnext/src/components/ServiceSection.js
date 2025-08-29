import React from "react";
import {
  Star,
  Navigation,
  PenTool,
  Shield,
  MessageCircle,
  Handshake,
} from "lucide-react";
import ServiceCard from "./ServiceCard";

// Map Font Awesome class names to Lucide icons
const iconMap = {
  "fa-solid fa-star": Star,
  "fa-solid fa-location-arrow": Navigation,
  "fa-solid fa-pen-nib": PenTool,
  "fa-solid fa-shield-halved": Shield,
  "fa-solid fa-comments": MessageCircle,
  "fa-solid fa-handshake": Handshake,
};

const ServicesSection = ({ services }) => {
  if (!services?.length) return null;

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-[28px] font-bold text-gray-900 mb-2">
            Our Services at One Dial
          </h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              icon={iconMap[service.icon_class] || Star}
              title={service.title}
              description={service.description}
              link={service.link}
              className={`${
                index % 2 === 0
                  ? "bg-[#0f172a] text-white"
                  : "bg-[#93a7ec] text-[#0f172a]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
