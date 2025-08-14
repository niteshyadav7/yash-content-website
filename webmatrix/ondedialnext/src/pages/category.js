import React from "react";
import { NextSeo } from "next-seo";
import CategoryData from "@/components/category/CategoryData";

const CategoryPage = ({ categories, listings }) => {
  return (
    <>
      <NextSeo
        title="Explore Categories - One Dial"
        description="Browse all business categories and subcategories on One Dial to find local services, products, and listings that suit your needs."
        canonical="https://onedialusa.com/category"
        openGraph={{
          type: "website",
          url: "https://onedialusa.com/category",
          title: "Explore Categories - One Dial",
          description:
            "Browse all business categories and subcategories on One Dial to find local services, products, and listings that suit your needs.",
          images: [
            {
              url: "https://onedialusa.com/img/og-categories.jpg",
              width: 800,
              height: 600,
              alt: "Explore Categories",
            },
          ],
          site_name: "One Dial",
        }}
        twitter={{
          handle: "@onedialusa",
          site: "@onedialusa",
          cardType: "summary_large_image",
        }}
      />
      <CategoryData categories={categories} listings={listings} />
    </>
  );
};

export async function getStaticProps() {
  try {
    const [categoriesRes, listingsRes] = await Promise.all([
      fetch("https://backend.onedialusa.com/api/categories"),
      fetch("https://backend.onedialusa.com/api/listings"),
    ]);

    const categoriesData = await categoriesRes.json();
    const listingData = await listingsRes.json();

    const categories = categoriesData.categories ?? [];
    const listings = listingData.listings ?? [];

    const categoriesX = categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      subcategories: (cat.subcategories ?? []).map((sub) => ({
        id: sub.id,
        name: sub.name,
        slug: sub.slug,
      })),
    }));

    const listingsX = listings.map((list) => ({
      id: list.id,
      category_id: list.category_id,
      subcategory_id: list.subcategory_id,
      category_name: list.category_name,
    }));

    return {
      props: { categories: categoriesX, listings: listingsX },
      revalidate: 120, // Regenerate every 2 minutes
    };
  } catch (error) {
    console.error("❌ Error fetching data in getStaticProps:", error);
    return {
      props: { categories: [], listings: [] },
      revalidate: 120,
    };
  }
}

export default CategoryPage;
