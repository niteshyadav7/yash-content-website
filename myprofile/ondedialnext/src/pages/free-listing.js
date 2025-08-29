import FreeListing from "@/components/free-listing/FreeListing";
import { NextSeo } from "next-seo";
import { useCanonical } from "@/libs/useCanonical";

const FreeListingPage = () => {
  const canonicalUrl = useCanonical("/free-listing"); // ✅ automatic canonical

  return (
    <>
      <NextSeo
        title="Submit Your Free Business Listing – One Dial"
        description="Add your business to One Dial for free and get discovered by local customers. Submit your listing today!"
        canonical={canonicalUrl} // ✅ automatic
        openGraph={{
          url: canonicalUrl,
          title: "Submit Your Free Business Listing – One Dial",
          description:
            "Add your business to One Dial for free and get discovered by local customers. Submit your listing today!",
          site_name: "One Dial USA",
          images: [
            {
              url: "https://onedialusa.com/img/free-listing-og.jpg",
              width: 800,
              height: 600,
              alt: "Free Listing",
            },
          ],
        }}
        twitter={{
          cardType: "summary_large_image",
          handle: "@onedialusa",
          site: "@onedialusa",
        }}
      />
      <FreeListing />
    </>
  );
};

export default FreeListingPage;
