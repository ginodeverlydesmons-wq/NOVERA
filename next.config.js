/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/NOVERA",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
