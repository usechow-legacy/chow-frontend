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
  experimental: {
    serverComponentsExternalPackages: ["pino", "pino-pretty"],
    missingSuspenseWithCSRBailout: false, // TODO: fix this issue and remove this line
  },
};

export default nextConfig;
