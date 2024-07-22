import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { require_react } from "/build/_shared/chunk-BOXFZXVX.js";
import { require_node } from "/build/_shared/chunk-G7CHZRZX.js";
import "/build/_shared/chunk-GIAAE3CH.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import "/build/_shared/chunk-UWV35TSL.js";
import { require_session } from "/build/_shared/chunk-V22J52NZ.js";
import { useFetcher, useSearchParams } from "/build/_shared/chunk-WQXRAIMQ.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";

// app/routes/join.tsx
const import_node = __toESM(require_node(), 1);
const import_react2 = __toESM(require_react(), 1);
const import_session = __toESM(require_session(), 1);
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/routes/join.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/routes/join.tsx",
  );
  import.meta.hot.lastModified = "1701190307494.703";
}
function Index() {
  _s();
  const [searchParams] = useSearchParams();
  const fetcher = useFetcher();
  (0, import_react2.useEffect)(() => {
    if (searchParams) {
      const code = searchParams.get("token");
      if (code) {
        fetcher.submit(
          {
            code,
          },
          {
            method: "POST",
            action: "/join",
          },
        );
      }
    }
  }, [searchParams]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "div",
    { className: "flex w-full h-screen justify-center items-center", children: "Stiamo elaborando la tua richiesta." },
    void 0,
    false,
    {
      fileName: "app/routes/join.tsx",
      lineNumber: 67,
      columnNumber: 10,
    },
    this,
  );
}
_s(Index, "FpyONE7uR4+6FL6Z6ja8G8nxxYQ=", false, () => [useSearchParams, useFetcher]);
_c = Index;
let _c;
$RefreshReg$(_c, "Index");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export { Index as default };
//# sourceMappingURL=/build/routes/join-JRZDCQED.js.map
