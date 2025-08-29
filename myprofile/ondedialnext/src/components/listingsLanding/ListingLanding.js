// components/listings/ListingLanding.jsx
import React from "react";
import BusinessListing from "./BusinessListing";
import Question from "../Question";

const ListingLanding = ({ data, baseURL, slug }) => {
  return (
    <div className="mt-14">
      <BusinessListing data={data} baseURL={baseURL} slug={slug} />
      <Question />
    </div>
  );
};

export default ListingLanding;
