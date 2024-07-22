import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";

// app/components/ui/logo.tsx
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/ui/logo.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/ui/logo.tsx",
  );
  import.meta.hot.lastModified = "1680045814068.9553";
}
const allSizes = {
  xs: "h-4 w-4",
  sm: "h-6 w-6",
  md: "h-8 w-8",
  lg: "h-12 w-12",
  xl: "h-16 w-16",
  "2xl": "h-24 w-24",
};
const Logo = ({ size = "md" }) => {
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "img",
    { src: "/logo.png", alt: "Chow logo", className: allSizes[size] },
    void 0,
    false,
    {
      fileName: "app/components/ui/logo.tsx",
      lineNumber: 32,
      columnNumber: 10,
    },
    this,
  );
};
_c = Logo;
const logo_default = Logo;
let _c;
$RefreshReg$(_c, "Logo");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

export { logo_default };
//# sourceMappingURL=/build/_shared/chunk-YWNQ6CTK.js.map
