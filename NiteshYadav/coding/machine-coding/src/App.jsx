import React, { useState } from "react";
import { useProductFetch } from "./hooks/useProductFetch";
import Card from "./components/Card";

const App = () => {
  const { data, error, loading } = useProductFetch(
    "https://dummyjson.com/products?limit=194",
  );
  const [search, setSearch] = useState("");
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error Occured</div>;

  const products = data.products;

  // tranformed Data:
  const transformedData = [...products].map((v) => ({
    id: v.id,
    title: v.title,
    category: v.category,
    price: v.price,
    rating: v.rating,
    brand: v.brand,
    img: v.images,
  }));

  const handleChange = (e) => {
    const value = e.target.value;
    setSearch(value);
  };
  const filterData = transformedData.filter(
    (v) =>
      (v.title?.toLowerCase() || "").includes(search.toLowerCase()) ||
      (v.category?.toLowerCase() || "").includes(search.toLowerCase()) ||
      (v.brand?.toLowerCase() || "").includes(search.toLowerCase()),
  );
  console.log(filterData);

  return (
    <>
      <h1>Products</h1>
      <input
        value={search}
        placeholder="Enter the product "
        style={{ marginLeft: "85px" }}
        onChange={handleChange}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "flex-start",
          flexWrap: "wrap",
          marginLeft:"70px"
        }}
      >
        {filterData.map((v) => (
          <Card key={v.id} v={v} />
        ))}
      </div>
    </>
  );
};

export default App;
