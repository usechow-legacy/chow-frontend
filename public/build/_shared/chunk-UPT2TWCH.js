import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";

// app/components/ui/inputMessage.tsx
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/ui/inputMessage.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/ui/inputMessage.tsx",
  );
  import.meta.hot.lastModified = "1706122237926.2986";
}
const InputMessage = ({ children, error, type }) => {
  if (!children && !error) {
    return null;
  }
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "span",
    {
      className: `text-sm ${type === "error" && "text-error"} ${type === "info" && "text-success"}`,
      children: children != null ? children : error,
    },
    void 0,
    false,
    {
      fileName: "app/components/ui/inputMessage.tsx",
      lineNumber: 29,
      columnNumber: 10,
    },
    this,
  );
};
_c = InputMessage;
const inputMessage_default = InputMessage;
let _c;
$RefreshReg$(_c, "InputMessage");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

export { inputMessage_default };
//# sourceMappingURL=/build/_shared/chunk-UPT2TWCH.js.map
