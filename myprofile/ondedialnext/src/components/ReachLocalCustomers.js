import React from "react";

const ReachLocalCustomers = ({ content }) => {
  if (!content) {
    return <div className="text-center py-12">No content available.</div>;
  }

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content (always centered) */}
          <div className="order-1 lg:order-1 flex flex-col justify-center items-center text-center">
            <h2
              className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight"
              dangerouslySetInnerHTML={{
                __html: content.heading.replace(
                  /<span>/g,
                  '<span class="text-orange-500">'
                ),
              }}
            />

            <p className="text-gray-700 leading-relaxed text-base sm:text-lg max-w-md">
              {content.paragraph}
            </p>

            {content.link_text && content.link_url && (
              <a
                href={content.link_url}
                className="inline-block bg-blue-600 text-white px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl mt-6 sm:mt-8"
              >
                {content.link_text}
              </a>
            )}
          </div>

          {/* Image (bottom on mobile, right on desktop) */}
          <div className="order-2 lg:order-2 flex justify-center">
            <div className="relative w-full max-w-md lg:max-w-full">
              <img
                src="https://onedialusa.com/_next/image?url=%2Fimg%2Fbussiness.avif&w=1600&q=80"
                alt="Business meeting and collaboration"
                className="rounded-lg shadow-2xl w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReachLocalCustomers;
