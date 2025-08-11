import React, { useState, useEffect } from "react";

const PhotoSlider = () => {
  const photos = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const imageWidth = 200; // px
  const gap = 10; // px
  const totalWidth = imageWidth + gap;

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 5s
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? photos.length - 1 : prev - 1
    );
  };

  return (
    <div>
      <h3 className="text-xl font-semibold text-gray-900 mb-6">Gallery</h3>

      <div className="relative w-full overflow-hidden rounded-lg flex justify-center">
        {/* Slider Track */}
        <div
          className="flex transition-transform duration-700"
          style={{
            transform: `translateX(-${currentIndex * totalWidth}px)`,
            gap: `${gap}px`,
          }}
        >
          {photos.map((i, index) => (
            <div
              key={index}
              className="flex items-center justify-center bg-gray-200 text-gray-500"
              style={{
                width: `${imageWidth}px`,
                height: `${imageWidth}px`,
                flexShrink: 0,
              }}
            >
              Photo {i}
            </div>
          ))}
        </div>

        {/* Prev Button */}
        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-gray-800 text-white px-3 py-2 rounded-full hover:bg-gray-600"
        >
          &#8592;
        </button>

        {/* Next Button */}
        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-gray-800 text-white px-3 py-2 rounded-full hover:bg-gray-600"
        >
          &#8594;
        </button>
      </div>
    </div>
  );
};

export default PhotoSlider;
