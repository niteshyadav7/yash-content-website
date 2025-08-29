"use client";

import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import Image from "next/image";
import Link from "next/link";

const BlogHelper = ({
  sectionTitle = "Related Articles",
  linkText = "Explore All Blog",
  apiUrl = "https://backend.onedialusa.com/api/blogs",
}) => {
  const [blogs, setBlogs] = useState([]);
  const [loadedImages, setLoadedImages] = useState({});
  const [imageErrors, setImageErrors] = useState({});

  const baseUrl = "https://backend.onedialusa.com/assets/img/blogs/";
  const fallbackImage =
    "https://images.unsplash.com/photo-1499750310107-5fef28a66643?fm=jpg&q=60&w=1000";

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const res = await fetch(apiUrl);
        const data = await res.json();
        const blogList = data?.blogs?.blogs?.data || [];
        setBlogs(blogList);
      } catch (error) {
        console.error("Failed to fetch blogs:", error);
      }
    }
    fetchBlogs();
  }, [apiUrl]);

  const handleImageLoad = (id) =>
    setLoadedImages((prev) => ({ ...prev, [id]: true }));
  const handleImageError = (id) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
    setLoadedImages((prev) => ({ ...prev, [id]: true }));
  };

  const stripHTML = (html, maxLength = 160) => {
    if (!html || typeof html !== "string") return "";
    const text = html.replace(/<[^>]*>?/gm, "");
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

  const getFallbackContent = (blog) => {
    if (blog.category) return `Explore more about ${blog.category.name}.`;
    if (blog.title) return `Learn insights on "${blog.title}".`;
    return "Stay tuned for updates.";
  };

  return (
    <section className="py-8 md:py-12 bg-white px-6 md:px-20">
      <div className="container mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-[28px] font-bold text-gray-800">
            {sectionTitle}
          </h2>
          <Link
            href="/blog"
            className="inline-block px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg shadow hover:bg-blue-700 hover:shadow-md transition-colors duration-200"
          >
            {linkText}
          </Link>
        </div>

        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 3000 }}
          spaceBetween={16}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {blogs.map((blog) => (
            <SwiperSlide key={blog.id} className="h-full flex">
              <div className="flex flex-col h-full w-full bg-white rounded-xl border border-gray-200 shadow-sm duration-300 overflow-hidden min-h-[420px]">
                <div className="relative w-full h-48">
                  <Image
                    src={
                      imageErrors[blog.id]
                        ? fallbackImage
                        : `${baseUrl}${blog.image}`
                    }
                    alt={blog.title || "Blog Image"}
                    fill
                    unoptimized
                    className={`object-cover transition-opacity duration-500 ${
                      loadedImages[blog.id] ? "opacity-100" : "opacity-0"
                    }`}
                    onLoad={() => handleImageLoad(blog.id)}
                    onError={() => handleImageError(blog.id)}
                  />
                </div>

                <div className="flex flex-col flex-grow p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                    {blog.title || "Untitled Blog"}
                  </h3>

                  <p className="text-sm text-gray-600 mb-4 line-clamp-3 min-h-[60px]">
                    {blog.content
                      ? stripHTML(blog.content)
                      : getFallbackContent(blog)}
                  </p>

                  <div className="mt-auto">
                    <Link
                      href={`/blog/${blog.slug}`}
                      className="inline-block text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default React.memo(BlogHelper);
