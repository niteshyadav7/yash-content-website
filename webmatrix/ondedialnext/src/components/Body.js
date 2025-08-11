import React, { useEffect, useState } from "react";
import ManageFreeListing from "./ManageFreeListing";
import ReachLocalCustomers from "./ReachLocalCustomers";
import SimpleStepsSection from "./SimpleStepsSelection";
import ReadyToGetStarted from "./ReadyToGetStarted";
import ServicesSection from "./ServiceSection";
import AppDetailContent from "./AppDetailContent";
import FeaturedCarousel from "./FeaturedCarousel";

const Body = ({ cityId }) => {
  // const cityId = 6267;
  return (
    <div>
      <main className="overflow-auto px-2 sm:px-4 lg:px-10 xl:px-16 mx-auto max-w-full">
        <FeaturedCarousel cityId={cityId} />
        <ManageFreeListing />
        <ReachLocalCustomers />
        <SimpleStepsSection />
      </main>

      <ReadyToGetStarted />

      <main className="overflow-auto px-2 sm:px-4 lg:px-10 xl:px-16 mx-auto max-w-full">
        <ServicesSection />
        <AppDetailContent />
      </main>
    </div>
  );
};

export default Body;
