import React from "react";
import ManageFreeListing from "./ManageFreeListing";
import ReachLocalCustomers from "./ReachLocalCustomers";
import SimpleStepsSection from "./SimpleStepsSelection";
import ReadyToGetStarted from "./ReadyToGetStarted";
import ServicesSection from "./ServiceSection";
import AppDetailContent from "./AppDetailContent";
import FeaturedCarousel from "./FeaturedCarousel";
import HomeDescription from "./HomeDescription";
import Article from "./Article";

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
  descriptionContent,
  blogData,
}) => {
  return (
    <div className="bg-white">
      {/* Central container for equal spacing */}
      <div className="w-full max-w-[1440px] mx-auto px-4 lg:px-12 xl:px-24">
        <FeaturedCarousel cityId={cityId} featuredListings={featuredListings} />
        <ManageFreeListing content={manageFreeListingContent} />
        <ReachLocalCustomers content={reachLocalCustomersContent} />
        <SimpleStepsSection
          section={simpleStepsSection}
          steps={simpleStepsSteps}
        />
      </div>

      {/* Full-width ReadyToGetStarted */}
      <ReadyToGetStarted ctaData={ctaData} />

      {/* Back to central container */}
      <div className="w-full max-w-[1440px] mx-auto px-4 lg:px-12 xl:px-24">
        <Article initialBlogs={blogData} />
        <HomeDescription descriptionContent={descriptionContent} />
        <ServicesSection services={services} />
        <AppDetailContent appContent={appContent} />
      </div>
    </div>
  );
};

export default Body;
