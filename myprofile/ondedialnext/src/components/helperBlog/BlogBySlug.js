"use client";

import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import Image from "next/image";
import Link from "next/link";

// Simple in-memory cache
const blogCache = {};

const BlogBySlug = ({
  sectionTitle = "Related Articles",
  linkText = "Explore All Blog",
  slug = null,
  apiUrl = "https://backend.onedialusa.com/api/blogs",
}) => {
  const [blogs, setBlogs] = useState([]);
  const [loadedImages, setLoadedImages] = useState({});
  const [imageErrors, setImageErrors] = useState({});

  const baseUrl = "https://backend.onedialusa.com/assets/img/blogs/";
  const fallbackImage =
    "https://images.unsplash.com/photo-1499750310107-5fef28a66643?fm=jpg&q=60&w=1000";

  useEffect(() => {
    const cacheKey = slug || "all";

    if (blogCache[cacheKey]) {
      setBlogs(blogCache[cacheKey]);
      return;
    }

    async function fetchBlogs() {
      try {
        const res = await fetch(apiUrl);
        const data = await res.json();
        const allBlogs = data?.blogs?.blogs?.data || [];

        let filteredBlogs = allBlogs;
        if (slug) {
          filteredBlogs = allBlogs.filter(
            (blog) => blog.category?.slug === slug
          );
        }

        if (filteredBlogs.length === 0) {
          filteredBlogs = allBlogs.slice(0, 10);
        }

        blogCache[cacheKey] = filteredBlogs;
        setBlogs(filteredBlogs);
      } catch (error) {
        console.error("Failed to fetch blogs:", error);
      }
    }

    fetchBlogs();
  }, [apiUrl, slug]);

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
    <section className="py-8 md:py-12  px-4 sm:px-6 lg:px-12 xl:px-24">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Heading */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <h2 className="text-[18px] md:text-[28px] font-semibold md:font-bold text-gray-800 line-clamp-1">
            Read our latest blogs related to {slug ? `${slug}` : "Automotive"}
          </h2>

          <Link
            href="/blog"
            className="no-underline whitespace-nowrap text-[13px] md:text-[16px] bg-[#5b8aff] text-white font-medium px-4 md:px-10 py-2 md:py-2.5 rounded-md border-2 border-[#5b8aff] transition duration-300 hover:bg-white hover:text-[#5b8aff]"
          >
            {linkText}
          </Link>
        </div>

        {/* Swiper */}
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
              <div className="flex flex-col h-full w-full bg-white rounded border border-gray-200 shadow-sm duration-300 overflow-hidden min-h-[420px]">
                {/* Image */}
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

                {/* Content */}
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

export default React.memo(BlogBySlug);
