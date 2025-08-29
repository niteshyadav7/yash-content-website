import React from "react";
import { NextSeo } from "next-seo";
import { useCanonical } from "@/libs/useCanonical";
import Body from "@/components/Body";
import ImageBox from "@/components/ImageBox";

let cache = {};
const CACHE_TTL = 60 * 30 * 1000;

export async function getServerSideProps() {
  const cityId = 6267;
  const now = Date.now();

  if (cache.home && now - cache.home.timestamp < CACHE_TTL) {
    return { props: cache.home.data };
  }

  const urls = [
    "https://backend.onedialusa.com/api/listings",
    "https://backend.onedialusa.com/api/claim-content",
    "https://backend.onedialusa.com/api/business-content",
    "https://backend.onedialusa.com/api/detail-content",
    "https://backend.onedialusa.com/api/cta-content",
    "https://backend.onedialusa.com/api/our-services",
    "https://backend.onedialusa.com/api/app-detail-content",
    "https://backend.onedialusa.com/api/home-description",
    "https://backend.onedialusa.com/api/blogs",
  ];

  const [
    listingsData,
    claimData,
    businessData,
    detailData,
    ctaDataList,
    servicesData,
    appDetailData,
    homeDescription,
    blogData,
  ] = await Promise.all(
    urls.map((url) =>
      fetch(url, { headers: { Connection: "keep-alive" } }).then((res) =>
        res.json()
      )
    )
  );

  const featuredListings = (listingsData?.listings || [])
    .filter((item) => item.city_id === cityId)
    .map(({ slug, feature_image, title, address }) => ({
      slug,
      feature_image,
      title,
      address,
    }))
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
  const descriptionContent =
    Array.isArray(homeDescription) && homeDescription.length > 0
      ? homeDescription[0]
      : null;

  const blogs = blogData?.blogs?.blogs?.data || [];

  // SEO data
  const seoTitle = "Find Local Businesses in Your City";
  const seoDescription =
    "Discover verified local businesses and services in your city. Manage free listings, reach local customers, and explore top services.";
  const seoKeywords = [
    "local business",
    "city services",
    "verified listings",
    ...featuredListings.map((item) => item.title),
  ].join(", ");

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
    seoTitle,
    seoDescription,
    seoKeywords,
    descriptionContent,
    blogs,
  };

  cache.home = { timestamp: now, data: propsData };

  return { props: propsData };
}

export default function Home(props) {
  const canonical = useCanonical();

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
    seoTitle,
    seoDescription,
    seoKeywords,
    descriptionContent,
    blogs,
  } = props;

  return (
    <>
      <NextSeo
        title={seoTitle}
        description={seoDescription}
        canonical={canonical}
        openGraph={{
          url: canonical,
          title: seoTitle,
          description: seoDescription,
          type: "website",
          images: [
            {
              url: `${process.env.NEXT_PUBLIC_SITE_URL}/default-image.jpg`,
              width: 1200,
              height: 630,
              alt: "Default Image",
            },
          ],
        }}
        twitter={{
          handle: "@yourhandle",
          site: "@yourhandle",
          cardType: "summary_large_image",
        }}
        additionalMetaTags={[
          {
            name: "keywords",
            content: seoKeywords,
          },
        ]}
      />
      <ImageBox cityId={cityId} />
      <Body
        cityId={cityId}
        featuredListings={featuredListings}
        manageFreeListingContent={manageFreeListingContent}
        reachLocalCustomersContent={reachLocalCustomersContent}
        simpleStepsSection={simpleStepsSection}
        simpleStepsSteps={simpleStepsSteps}
        ctaData={ctaData}
        descriptionContent={descriptionContent}
        services={services}
        appContent={appContent}
        blogData={blogs}
      />
    </>
  );
}
