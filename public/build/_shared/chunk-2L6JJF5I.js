import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";

// app/utils/getRedirectUrl.ts
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/utils/getRedirectUrl.ts",
  );
  import.meta.hot.lastModified = "1709158991133.9873";
}
const getRedirectUrl = (url, redirectTo) => {
  if (!redirectTo) {
    return url;
  }
  if (url.includes("?")) {
    const params2 = new URLSearchParams([["redirectTo", redirectTo]]);
    return `${url}&${params2}`;
  }
  const params = new URLSearchParams([["redirectTo", redirectTo]]);
  return `${url}?${params}`;
};
const getRedirectUrl_default = getRedirectUrl;

export { getRedirectUrl_default };
//# sourceMappingURL=/build/_shared/chunk-2L6JJF5I.js.map
