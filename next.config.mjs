const isDevelopment = process.env.NODE_ENV === "development";

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""} https://connect.facebook.net https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://images.unsplash.com https://www.facebook.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://www.facebook.com https://connect.facebook.net",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: {
    dangerouslyAllowSVG: false,
    formats: ["image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/photo-*",
      },
    ],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      {
        source: "/produto/cabelo-brasileiro-virgem-castanho-escuro",
        destination: "/produto/cabelo-do-sul-virgem-castanho",
        permanent: true,
      },
      {
        source: "/produto/cabelo-russo-loiro-perolado-premium",
        destination: "/produto/cabelo-do-sul-loiro-perolado",
        permanent: true,
      },
      {
        source: "/produto/mega-hair-fita-adesiva-morena-iluminada",
        destination: "/produto/cabelo-do-sul-fita-adesiva-morena-iluminada",
        permanent: true,
      },
      {
        source: "/produto/cabelo-ondulado-natural-brasileiro",
        destination: "/produto/cabelo-do-sul-ondulado-natural",
        permanent: true,
      },
      {
        source: "/produto/mega-hair-nanocapsulas-queratina-virgem",
        destination: "/produto/cabelo-do-sul-nanocapsulas-queratina",
        permanent: true,
      },
      {
        source: "/produto/cabelo-cacheado-definido-castanho",
        destination: "/produto/cabelo-do-sul-cacheado-3a-3b",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
