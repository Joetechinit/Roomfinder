/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/photo-**",
      },
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/property-photos/**",
      },
      // Official hotel photos only — each host is one real hotel's
      // own website (see data/real-hotels.ts). Never an aggregator.
      { protocol: "https", hostname: "www.ekohotels.com", pathname: "/assets/img/**" },
      { protocol: "https", hostname: "media.radissonhotels.net", pathname: "/image/**" },
      { protocol: "https", hostname: "m.ahstatic.com", pathname: "/is/image/**" },
      { protocol: "https", hostname: "marriott.scene7.com", pathname: "/is/image/**" },
      { protocol: "https", hostname: "cache.marriott.com", pathname: "/content/dam/**" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
