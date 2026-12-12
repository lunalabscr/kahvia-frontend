// Orders go through WhatsApp, so a production build without the number must fail
// instead of shipping buttons that lead nowhere.
if (
  process.env.VERCEL_ENV === "production" &&
  !process.env.NEXT_PUBLIC_PHONE_NUMBER &&
  !process.env.NEXT_PUBLIC_NUMBER
) {
  throw new Error(
    "Missing WhatsApp number: set NEXT_PUBLIC_PHONE_NUMBER or NEXT_PUBLIC_NUMBER.",
  );
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 80],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  experimental: {
    optimizeCss: true,
  },
};

export default nextConfig;
