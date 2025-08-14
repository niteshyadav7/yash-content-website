import Body from "@/components/Body";
import ImageBox from "@/components/ImageBox";
import React from "react";

// Simple in-memory cache (resets on server restart)
let cache = {};
const CACHE_TTL = 60 * 10 * 1000; // 10 minutes

export async function getServerSideProps() {
  const cityId = 6267;

  // Check cache first
  const now = Date.now();
  if (cache.home && now - cache.home.timestamp < CACHE_TTL) {
    return { props: cache.home.data };
  }

  // List of API URLs
  const urls = [
    "https://backend.onedialusa.com/api/listings",
    "https://backend.onedialusa.com/api/claim-content",
    "https://backend.onedialusa.com/api/business-content",
    "https://backend.onedialusa.com/api/detail-content",
    "https://backend.onedialusa.com/api/cta-content",
    "https://backend.onedialusa.com/api/our-services",
    "https://backend.onedialusa.com/api/app-detail-content",
  ];

  // Parallel fetch + parse JSON in one go
  const [
    listingsData,
    claimData,
    businessData,
    detailData,
    ctaDataList,
    servicesData,
    appDetailData,
  ] = await Promise.all(
    urls.map(url =>
      fetch(url, { headers: { Connection: "keep-alive" } }).then(res => res.json())
    )
  );

  const featuredListings = (listingsData?.listings || [])
    .filter(item => item.city_id === cityId)
    .map(({ slug, feature_image, title, address }) => ({
      slug,
      feature_image,
      title,
      address,
    }))
    .slice(0, 20);

  const manageFreeListingContent = claimData.find(item => item.is_active === 1) || null;
  const reachLocalCustomersContent = businessData.find(item => item.is_active === 1) || null;

  const simpleStepsSection = detailData.find(
    item => item.content_type === "section" && item.is_active === 1
  );
  const simpleStepsSteps = detailData
    .filter(item => item.content_type === "step" && item.is_active === 1)
    .sort((a, b) => a.order_number - b.order_number);

  const ctaData = ctaDataList.find(item => item.is_active === 1) || null;
  const services = Array.isArray(servicesData)
    ? servicesData.filter(s => s.is_active)
    : [];

  const appContent = Array.isArray(appDetailData) && appDetailData.length > 0
    ? appDetailData[0]
    : null;

  const propsData = {
    cityId,
    featuredListings,
    manageFreeListingContent,
    reachLocalCustomersContent,
    simpleStepsSection,
    simpleStepsSteps,
    ctaData,
    services,
    appContent,
  };

  // Store in cache
  cache.home = { timestamp: now, data: propsData };

  return { props: propsData };
}

export default function Home(props) {
  const {
    cityId,
    featuredListings,
    manageFreeListingContent,
    reachLocalCustomersContent,
    simpleStepsSection,
    simpleStepsSteps,
    ctaData,
    services,
    appContent,
  } = props;

  return (
    <>
      <ImageBox cityId={cityId} />
      <Body
        cityId={cityId}
        featuredListings={featuredListings}
        manageFreeListingContent={manageFreeListingContent}
        reachLocalCustomersContent={reachLocalCustomersContent}
        simpleStepsSection={simpleStepsSection}
        simpleStepsSteps={simpleStepsSteps}
        ctaData={ctaData}
        services={services}
        appContent={appContent}
      />
    </>
  );
}
