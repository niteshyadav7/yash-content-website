import { useRouter } from "next/router";
import React, { useState, useEffect } from "react";
import axios from "axios";
import BusinessListing from "./BusinessListing";

const ListingLanding = ({ slug }) => {
  const [data, setData] = useState([]);

  const fetchData = async function () {
    const res = await axios(
      `https://backend.onedialusa.com/api/listings/${slug}`
    );
    const result = res.data?.listing;
    // console.log(result);

    setData(result);
  };
  useEffect(() => {
    if (!slug) return; // wait until slug is available
    fetchData();
  }, [slug]);

  return (
    <div className="mt-14">
      <BusinessListing
        data={data}
        baseURL={`https://backend.onedialusa.com/assets/img/listing/`}
        slug={slug}
      />
    </div>
  );
};

export default ListingLanding;
