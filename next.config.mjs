/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "chow.fra1.digitaloceanspaces.com",
        port: "",
      },
    ],
  },
};

export default nextConfig;
