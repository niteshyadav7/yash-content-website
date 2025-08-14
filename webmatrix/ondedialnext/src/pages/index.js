import Body from "@/components/Body";
import ImageBox from "@/components/ImageBox";
import React from "react";

export async function getServerSideProps() {
  const cityId = 6267;

  const [
    listingsRes,
    claimRes,
    businessRes,
    detailRes,
    ctaRes,
    servicesRes,
    appDetailRes,
  ] = await Promise.all([
    fetch("https://backend.onedialusa.com/api/listings"),
    fetch("https://backend.onedialusa.com/api/claim-content"),
    fetch("https://backend.onedialusa.com/api/business-content"),
    fetch("https://backend.onedialusa.com/api/detail-content"),
    fetch("https://backend.onedialusa.com/api/cta-content"),
    fetch("https://backend.onedialusa.com/api/our-services"),
    fetch("https://backend.onedialusa.com/api/app-detail-content"),
  ]);

  const [
    listingsData,
    claimData,
    businessData,
    detailData,
    ctaDataList,
    servicesData,
    appDetailData,
  ] = await Promise.all([
    listingsRes.json(),
    claimRes.json(),
    businessRes.json(),
    detailRes.json(),
    ctaRes.json(),
    servicesRes.json(),
    appDetailRes.json(),
  ]);

  const featuredListings = (listingsData?.listings || [])
    .filter((item) => item.city_id === cityId)
    .map(({ slug, feature_image, title, address }) => ({
      slug,
      feature_image,
      title,
      address,
    }))
    // .sort(() => Math.random() - 0.5)
    .slice(0, 20);

  const manageFreeListingContent =
    claimData.find((item) => item.is_active === 1) || null;
  const reachLocalCustomersContent =
    businessData.find((item) => item.is_active === 1) || null;

  const simpleStepsSection = detailData.find(
    (item) => item.content_type === "section" && item.is_active === 1
  );
  const simpleStepsSteps = detailData
    .filter((item) => item.content_type === "step" && item.is_active === 1)
    .sort((a, b) => a.order_number - b.order_number);

  const ctaData = ctaDataList.find((item) => item.is_active === 1) || null;

  const services = Array.isArray(servicesData)
    ? servicesData.filter((s) => s.is_active)
    : [];

  const appContent =
    Array.isArray(appDetailData) && appDetailData.length > 0
      ? appDetailData[0]
      : null;

  return {
    props: {
      cityId,
      featuredListings,
      manageFreeListingContent,
      reachLocalCustomersContent,
      simpleStepsSection,
      simpleStepsSteps,
      ctaData,
      services,
      appContent,
    },
  };
}

export default function Home({
  cityId,
  featuredListings,
  manageFreeListingContent,
  reachLocalCustomersContent,
  simpleStepsSection,
  simpleStepsSteps,
  ctaData,
  services,
  appContent,
}) {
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

// now this i am going to optimize my code for server side rendering
