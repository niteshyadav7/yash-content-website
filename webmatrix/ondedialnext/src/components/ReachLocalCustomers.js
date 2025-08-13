import React from "react";

const ReachLocalCustomers = ({ content }) => {
  if (!content) {
    return <div className="text-center py-16">No content available.</div>;
  }

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1 flex justify-center items-center flex-col">
            <h2
              className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 leading-tight"
              dangerouslySetInnerHTML={{
                __html: content.heading.replace(
                  /<span>/g,
                  '<span class="text-orange-500">'
                ),
              }}
            />
            <p
              className="text-center mx-auto max-w-2xl leading-relaxed text-base text-gray-700"
              style={{ width: "400px" }}
            >
              {content.paragraph}
            </p>
            {content.link_text && content.link_url && (
              <a
                href={content.link_url}
                className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl mt-4"
              >
                {content.link_text}
              </a>
            )}
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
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
