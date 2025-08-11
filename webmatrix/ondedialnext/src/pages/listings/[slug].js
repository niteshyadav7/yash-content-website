// pages/blog/[id].js
import ListingLanding from "@/components/listings/ListingLanding";
import axios from "axios";
import { useRouter } from "next/router";

export default function BlogPost() {
  const router = useRouter();
  const { slug } = router.query;

  console.log(slug);
  return (
    <div>
      <ListingLanding slug={slug} />
    </div>
  );
}
