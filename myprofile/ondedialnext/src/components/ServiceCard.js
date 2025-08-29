import React from "react";
import { DivideIcon } from "lucide-react";
import Link from "next/link";

const ServiceCard = ({
  icon: Icon = DivideIcon,
  title,
  description,
  link,
  className = "",
}) => {
  return (
    <div className={`rounded-lg shadow-md py-8 px-4 text-center ${className}`}>
      <div className="flex justify-center mb-3">
        <div className="w-16 h-16 rounded-full flex items-center justify-center">
          <Icon className="w-8 h-8 text-white" />
        </div>
      </div>

      <Link href={link}>
        <h3 className="text-xl font-semibold text-white mb-4 hover:text-blue-500 cursor-pointer">
          {title}
        </h3>
      </Link>

      <p className="text-base text-white leading-relaxed">{description}</p>
    </div>
  );
};

export default ServiceCard;
