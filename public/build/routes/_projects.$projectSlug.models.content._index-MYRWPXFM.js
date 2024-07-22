import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import "/build/_shared/chunk-BOXFZXVX.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import "/build/_shared/chunk-UWV35TSL.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";

// app/routes/_projects.$projectSlug.models.content._index.tsx
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/routes/_projects.$projectSlug.models.content._index.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/routes/_projects.$projectSlug.models.content._index.tsx",
  );
  import.meta.hot.lastModified = "1701190307487.4065";
}
function Model() {
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "div",
    { className: "flex flex-col w-full h-full justify-center items-center", children: "Nessun modello selezionato" },
    void 0,
    false,
    {
      fileName: "app/routes/_projects.$projectSlug.models.content._index.tsx",
      lineNumber: 22,
      columnNumber: 10,
    },
    this,
  );
}
_c = Model;
let _c;
$RefreshReg$(_c, "Model");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export { Model as default };
//# sourceMappingURL=/build/routes/_projects.$projectSlug.models.content._index-MYRWPXFM.js.map
