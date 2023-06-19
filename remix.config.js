/**
 * @type {import('@remix-run/dev').AppConfig}
 */
module.exports = {
  tailwind: true,
  ignoredRouteFiles: [".*"],
  serverModuleFormat: "cjs",
  future: {
    // unstable_dev: true,
    v2_normalizeFormMethod: true,
  },
  // appDirectory: "app",
  // assetsBuildDirectory: "public/build",
  // serverBuildPath: "build/index.js",
  // publicPath: "/build/",
};
