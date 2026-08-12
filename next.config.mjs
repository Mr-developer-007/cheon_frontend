/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pub-46de13bb5d2a4dbbb2c5687192bf8e9f.r2.dev",
        port: "",
        pathname: "/products/**",
      },
    ],
  },
};

export default nextConfig;
