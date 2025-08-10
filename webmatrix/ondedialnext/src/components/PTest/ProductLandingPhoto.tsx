import React, { useRef, useEffect, useState } from "react";
import Style from "../style/productlandingphoto.module.scss";

interface IType {
  singleListingData: any;
  baseUrl: string;
}

const ProductLandingPhoto: React.FC<IType> = ({
  singleListingData,
  baseUrl,
}) => {
  const scrollRef = useRef<HTMLUListElement>(null);
  const [pixabayImages, setPixabayImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const rawServices =
    singleListingData?.listing?.listing_content?.[0]?.services || "";

  const servicesArray =
    typeof rawServices === "string"
      ? rawServices
          .split(",")
          .map((s) => s.replace(/[^a-zA-Z0-9 ]/g, "").trim())
          .filter(Boolean)
      : [];

  const limitedServices = servicesArray.slice(0, 3);
  const fallbackTitle =
    singleListingData?.listing?.title?.replace(/[^a-zA-Z0-9 ]/g, "").trim() ||
    "business service";

  const searchQuery =
    limitedServices.length > 0 ? limitedServices.join(" ") : fallbackTitle;

  const featureImage =
    singleListingData?.listing?.feature_image &&
    `${baseUrl}${singleListingData?.listing.feature_image}`;

  useEffect(() => {
    const fetchImages = async (query: string) => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://pixabay.com/api/?key=51226788-6b5c8e80e840839d1d415467c&q=${encodeURIComponent(
            query
          )}&image_type=photo&per_page=7`
        );
        const data = await response.json();
        console.log("Pixabay Query:", query);
        return data?.hits?.map((img: any) => img.webformatURL) || [];
      } catch (error) {
        console.error("Pixabay fetch error:", error);
        return [];
      } finally {
        setLoading(false);
      }
    };

    const getImages = async () => {
      const primaryImages = await fetchImages(searchQuery);

      if (primaryImages.length === 0) {
        const fallbackImages = await fetchImages("business service");
        setPixabayImages(fallbackImages);
      } else {
        setPixabayImages(primaryImages);
      }
    };

    getImages();
  }, [searchQuery]);

  const allImages = [...(featureImage ? [featureImage] : []), ...pixabayImages];

  const scrollGallery = (direction: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -220 : 220,
        behavior: "smooth",
      });
    }
  };

  if (!loading && allImages.length === 0) return null;

  return (
    <div className={Style.photoSection} id="Photo">
      <h2>Gallery</h2>

      <button
        className={Style.scrollLeft}
        onClick={() => scrollGallery("left")}
        aria-label="Scroll Left"
      >
        &#10094;
      </button>

      <ul className={Style.scrollGallery} ref={scrollRef}>
        {allImages.map((url: string, index: number) => (
          <li key={index}>
            <img
              src={url}
              alt={`Gallery image ${index + 1}`}
              height={200}
              width={200}
              loading="lazy"
            />
          </li>
        ))}
      </ul>

      <button
        className={Style.scrollRight}
        onClick={() => scrollGallery("right")}
        aria-label="Scroll Right"
      >
        &#10095;
      </button>
    </div>
  );
};

export default ProductLandingPhoto;
