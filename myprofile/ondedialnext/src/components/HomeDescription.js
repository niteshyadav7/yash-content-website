import React from "react";

const HomeDescription = ({ descriptionContent }) => {
  if (
    !descriptionContent ||
    !descriptionContent.title ||
    !descriptionContent.content
  ) {
    return (
      <p className="text-center text-gray-500 italic py-6">
        No description available
      </p>
    );
  }

  return (
    <section className="bg-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 rounded ">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
        {descriptionContent.title}
      </h1>
      <div
        className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: descriptionContent.content }}
      />
    </section>
  );
};

export default HomeDescription;
