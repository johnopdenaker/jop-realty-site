import type { NextConfig } from "next";

const googleAnalyticsSources = [
  "https://www.googletagmanager.com",
  "https://www.google-analytics.com",
  "https://*.google-analytics.com",
  "https://analytics.google.com",
  "https://*.analytics.google.com",
].join(" ");

const contentSecurityPolicyReportOnly = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${googleAnalyticsSources}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${googleAnalyticsSources}`,
  "font-src 'self'",
  `connect-src 'self' ${googleAnalyticsSources}`,
  "frame-src 'self' https://www.googletagmanager.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    localPatterns: [
      {
        pathname: "/photos/**",
        search: "",
      },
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
  async redirects() {
    return [
      {
        source: "/industrial-space-chester-pa",
        destination: "/",
        permanent: true,
      },
      {
        source: "/commercial-space-chester-pa",
        destination: "/",
        permanent: true,
      },
      {
        source: "/industrial-space-near-philadelphia",
        destination: "/",
        permanent: true,
      },
      {
        source: "/warehouse-space-delaware-county-pa",
        destination: "/",
        permanent: true,
      },
      {
        source: "/outdoor-storage-near-wilmington-de",
        destination: "/outdoor-storage-chester-pa",
        permanent: true,
      },
      {
        source: "/contractor-storage-space-near-philadelphia",
        destination: "/",
        permanent: true,
      },
      {
        source: "/commercial-space-south-jersey",
        destination: "/",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
          {
            key: "Content-Security-Policy-Report-Only",
            value: contentSecurityPolicyReportOnly,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
