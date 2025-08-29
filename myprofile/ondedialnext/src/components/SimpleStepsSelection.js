const SimpleStepsSection = ({ section, steps }) => {
  if (!section) {
    return <div className="text-center py-16">No data available</div>;
  }

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-[28px] font-bold text-gray-900 mb-1">
            {section.title}
          </h2>
          <p className="text-base text-gray-600 max-w-4xl mx-auto">
            {section.subtitle}
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div
              key={step.id}
              className="bg-white rounded-lg border border-gray-200 py-6 px-2 shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex justify-center mb-6">
                <img
                  src={step.image_url}
                  alt={step.title}
                  className="w-12 h-12"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">
                {step.title}
              </h3>
              <p className="text-base text-gray-600 text-center leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SimpleStepsSection;
