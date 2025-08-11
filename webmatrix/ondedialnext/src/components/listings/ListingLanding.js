// components/listings/ListingLanding.jsx
import React from "react";
import BusinessListing from "./BusinessListing";

const ListingLanding = ({ data, baseURL, slug }) => {
  return (
    <div className="mt-14">
      <BusinessListing data={data} baseURL={baseURL} slug={slug} />
    </div>
  );
};

export default ListingLanding;
