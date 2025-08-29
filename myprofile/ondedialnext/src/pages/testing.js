const { default: TestingPage } = require("@/components/TestingPage");
const { default: axios } = require("axios");
const { useState, useEffect } = require("react");

const TestAPI = function () {
  const [data, setData] = useState("");

  const fetchData = async function () {
    const [categoriesRes, listingsRes] = await Promise.all([
      fetch("https://backend.onedialusa.com/api/categories"),
      fetch("https://backend.onedialusa.com/api/listings"),
    ]);
    const categoriesData = await categoriesRes.json();
    const listingData = await listingsRes.json();
    const categories = await categoriesData.categories;
    const listing = await listingData.listings;
    const categoriesX = (categories ?? []).map((cat) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      subcategories: (cat.subcategories ?? []).map((sub) => ({
        id: sub.id,
        name: sub.name,
        slug: sub.slug,
      })),
    }));

    const listingsX = (listing ?? []).map((list) => ({
      id: list.id,
      category_id: list.category_id,
      subcategory_id: list.subcategory_id,
      category_name: list.category_name,
    }));

    console.log(categoriesX);
    console.log(listingsX);

    // console.log(categories);
    // console.log(listing);
  };
  useEffect(() => {
    fetchData();
  }, []);
  console.log("Hello");

  return (
    <>
      <TestingPage />
    </>
  );
};

export default TestAPI;
