// pages/blog/[id].js
import ListingLanding from "@/components/listings/ListingLanding";
import axios from "axios";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function BlogPost() {
  const router = useRouter();
  const { slug } = router.query;

  console.log(slug);
  return (
    <div>
      {/* <h1>Blog Post ID: {slug}</h1> */}
      <ListingLanding slug={slug} />
    </div>
  );
}
