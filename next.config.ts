import type { NextConfig } from "next";
import { LEGACY_NEWS_REDIRECTS, LEGACY_PAGE_REDIRECTS } from "./src/lib/legacyNewsRedirects";

const nextConfig: NextConfig = {
  // Inline Tailwind CSS into the HTML so it isn't a render-blocking request (PageSpeed).
  experimental: {
    inlineCss: true,
  },
  async redirects() {
    return [
      ...LEGACY_NEWS_REDIRECTS.map(([source, destination]) => ({ source, destination, permanent: true })),
      // Anything else from the old news section (listing pages, Arabic-slug posts) lands on the media page.
      { source: "/news/:path*", destination: "/media", permanent: true },
      { source: "/ar/news/:path*", destination: "/media", permanent: true },
      // Old nit.com.sa pages (/ar/..., /en/...) still listed by search engines; nit.com.sa forwards
      // the path here, so map each one to its new page. ?lang=ar opens the Arabic version.
      ...LEGACY_PAGE_REDIRECTS.flatMap(([oldPath, newPath]) => [
        { source: `/ar${oldPath}`, destination: `${newPath}?lang=ar`, permanent: true },
        { source: `/en${oldPath}`, destination: newPath, permanent: true },
      ]),
      { source: "/ar/:path*", destination: "/?lang=ar", permanent: true },
      { source: "/en/:path*", destination: "/", permanent: true },
    ];
  },
  images: {
    // Next.js 16 only allows quality values listed here (defaults to [75] otherwise),
    // so any <Image quality={...}> prop outside this list gets rejected by the optimizer.
    qualities: [75, 90, 95, 100],
    // AVIF first (smaller files, same look), WebP fallback.
    formats: ["image/avif", "image/webp"],
    // Blog images uploaded through the NIT admin panel.
    // remotePatterns: [{ protocol: "https", hostname: "nit-admin.zakhf.com", pathname: "/media/**" }],
    remotePatterns: [
    {
      protocol: "https",
      hostname: "nit-admin.zakhf.com",
      pathname: "/media/**",
    },
    {
      protocol: "https",
      hostname: "admin.nesmainfrastructure.com",
      pathname: "/media/**",
    },
  ],

  },
};

export default nextConfig;
