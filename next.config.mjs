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
  eslint: {
    dirs: ["actions", "app", "components", "lib"],
  },
  output: "standalone",
};

export default nextConfig;
