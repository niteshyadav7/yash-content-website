/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      "localhost",
      "images.unsplash.com",
      "backend.onedialusa.com",
      "backend.miamixplore.org",
      "www.pressreleasepower.com",
      "img.freepik.com",
    ],
  },
};

export default nextConfig;
