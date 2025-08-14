import React, { useEffect, useState } from "react";
import ManageFreeListing from "./ManageFreeListing";
import ReachLocalCustomers from "./ReachLocalCustomers";
import SimpleStepsSection from "./SimpleStepsSelection";
import ReadyToGetStarted from "./ReadyToGetStarted";
import ServicesSection from "./ServiceSection";
import AppDetailContent from "./AppDetailContent";
import FeaturedCarousel from "./FeaturedCarousel";

const Body = ({
  cityId,
  featuredListings,
  manageFreeListingContent,
  reachLocalCustomersContent,
  simpleStepsSection,
  simpleStepsSteps,
  ctaData,
  services,
  appContent,
}) => {
  return (
    <div>
      <div className="mx-0 lg:mx-16 xl:mx-28">
        <FeaturedCarousel cityId={cityId} featuredListings={featuredListings} />
      </div>
      <ManageFreeListing content={manageFreeListingContent} />
      <ReachLocalCustomers content={reachLocalCustomersContent} />
      <SimpleStepsSection
        section={simpleStepsSection}
        steps={simpleStepsSteps}
      />

      <ReadyToGetStarted ctaData={ctaData} />

      <ServicesSection services={services} />
      <AppDetailContent appContent={appContent} />
    </div>
  );
};

export default Body;
