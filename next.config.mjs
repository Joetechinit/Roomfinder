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
      // Batch-2 hosts (5 Dec 2026) — these were live in data/real-hotels.ts
      // but missing here, so the optimizer returned 400 and the photos
      // never displayed. Every host below is one real property's own site.
      { protocol: "https", hostname: "image-tc.galaxy.tf", pathname: "/**" },
      { protocol: "https", hostname: "wa-uploads.profitroom.com", pathname: "/**" },
      { protocol: "https", hostname: "www.lagosoriental.com", pathname: "/Image/**" },
      { protocol: "https", hostname: "www.maisonfahrenheit.com", pathname: "/assets/**" },
      { protocol: "https", hostname: "festivalhotellagos.com", pathname: "/assets/**" },
      { protocol: "https", hostname: "www.thegeorgelagos.com", pathname: "/assets/**" },
      { protocol: "https", hostname: "villaangeliahotels.com", pathname: "/_next/image" },
      { protocol: "https", hostname: "limewoodvillahotel.com", pathname: "/assets/images/**" },
      { protocol: "https", hostname: "apapa.rockviewhotels.ng", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "avenue-suites.com", pathname: "/assets/img/**" },
      { protocol: "https", hostname: "derembrandthotels.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "dominioncourt.com.ng", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "georgeresidence.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "proofhotels.com", pathname: "/mylounge/uploads/**" },
      { protocol: "https", hostname: "thewheatbakerlagos.com", pathname: "/oatchace/**" },
      { protocol: "https", hostname: "www.elomazhotels.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "www.habitatsuiteslagos.com.ng", pathname: "/wp-content/uploads/**" },
      // Batch-3 hosts (6 Dec 2026) — each is one real property's own site.
      { protocol: "https", hostname: "preskenhotels.com", pathname: "/images/post/**" },
      { protocol: "https", hostname: "citiheighthotel.com", pathname: "/assets/img/**" },
      { protocol: "https", hostname: "eperesort.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "thedoverhotels.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "lacampagnetropicana.com", pathname: "/asset/img/**" },
      { protocol: "https", hostname: "bookings.whisperingpalmsresort.com", pathname: "/**" },
      { protocol: "https", hostname: "leola.ng", pathname: "/wp-content/**" },
      { protocol: "https", hostname: "www.lagosairporthotel.com.ng", pathname: "/images/**" },
      { protocol: "https", hostname: "thedelborough.com", pathname: "/img/**" },
      { protocol: "https", hostname: "static.wixstatic.com", pathname: "/media/**" },
      { protocol: "https", hostname: "heristays.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "sujimotonig.com", pathname: "/wp-content/uploads/**" },
      // Batch-4 hosts (7 Dec 2026) — each is one real property's own site.
      { protocol: "https", hostname: "bwchotels.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "www.hotelbonvoyageng.com", pathname: "/uploads/**" },
      { protocol: "https", hostname: "sojournerbygenesis.com", pathname: "/_next/static/media/**" },
      { protocol: "https", hostname: "vcphotels.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "www.hilton.com", pathname: "/im/en/**" },
      { protocol: "https", hostname: "orchidhotelsgroup-ng.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "royalresidenceslagos.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "kevronapartments.com", pathname: "/pictures/**" },
      { protocol: "https", hostname: "lifestyle18shortlet.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "platinumekohomes.com", pathname: "/assets/**" },
      { protocol: "https", hostname: "aisharresidence.com", pathname: "/wp-content/uploads/**" },
      { protocol: "https", hostname: "imagedelivery.net", pathname: "/**" },
      // Image-fix hosts (5 Dec 2026) — Wayback captures of hotels' own
      // sites (live sites down), Accor's own CDN, Blowfish's own site.
      { protocol: "https", hostname: "web.archive.org", pathname: "/web/**" },
      { protocol: "https", hostname: "www.ahstatic.com", pathname: "/photos/**" },
      { protocol: "https", hostname: "theblowfishhotel.com", pathname: "/wp-content/uploads/**" },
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
