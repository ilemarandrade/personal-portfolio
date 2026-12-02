/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    cpus: 1,
  },
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es"],
  },
};

module.exports = nextConfig;
