import React from "react";

const AppDetailContent = ({ appContent }) => {
  if (!appContent) return null;

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - image */}
          <div className="flex justify-center lg:justify-start h-auto lg:h-[450px]">
            <img
              src="https://onedialusa.com/img/mobileApp.avif"
              alt="Mobile App"
              className="w-full h-full object-cover rounded-3xl"
            />
          </div>

          {/* Right side - dynamic content */}
          <div className="space-y-6">
            <h2 className="text-[28px] font-bold text-gray-900 leading-tight">
              {appContent.title}
            </h2>

            {/* Dynamic List Content */}
            <div
              className="text-gray-700 leading-snug"
              dangerouslySetInnerHTML={{
                __html: appContent.list_content,
              }}
            />

            {/* Description */}
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-gray-700">
                <span className="font-semibold">Get the App:</span>{" "}
                {appContent.description}
              </p>
            </div>

            {/* App Store Buttons */}
            <div className="flex flex-row flex-wrap gap-3 items-center">
              <a
                href={appContent.play_store_link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center"
              >
                <img
                  src={appContent.playstore_image}
                  alt="Play Store"
                  className="h-12 w-auto object-contain"
                />
              </a>

              <a
                href={appContent.app_store_link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center"
              >
                <img
                  src={appContent.appstore_image}
                  alt="App Store"
                  className="h-12 w-auto object-contain"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* List styling */}
      <style jsx global>{`
        .text-gray-700 ul {
          list-style-type: disc;
          padding-left: 1.25rem; /* pl-5 */
          margin: 0;
        }
        .text-gray-700 ul li {
          line-height: 1.75rem; /* leading-relaxed */
          margin-bottom: 0.5rem; /* space-y-2 */
        }
      `}</style>
    </section>
  );
};

export default AppDetailContent;
