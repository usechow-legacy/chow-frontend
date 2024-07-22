import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import "/build/_shared/chunk-BOXFZXVX.js";
import "/build/_shared/chunk-GIAAE3CH.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import "/build/_shared/chunk-UWV35TSL.js";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "/build/_shared/chunk-WQXRAIMQ.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";

// app/root.tsx
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/root.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/root.tsx",
  );
}
function links() {
  return [
    {
      rel: "icon",
      href: "/favicon.ico",
      type: "image/png",
    },
  ];
}
const meta = () => [
  {
    charset: "utf-8",
    title: "Chow",
    viewport: "width=device-width,initial-scale=1",
  },
];
function ErrorBoundary() {
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "html",
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "head",
          {
            children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                "title",
                { children: "Si \xE8 verificato un errore | Chow" },
                void 0,
                false,
                {
                  fileName: "app/root.tsx",
                  lineNumber: 37,
                  columnNumber: 9,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                Meta,
                {},
                void 0,
                false,
                {
                  fileName: "app/root.tsx",
                  lineNumber: 38,
                  columnNumber: 9,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                Links,
                {},
                void 0,
                false,
                {
                  fileName: "app/root.tsx",
                  lineNumber: 39,
                  columnNumber: 9,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/root.tsx",
            lineNumber: 36,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "body",
          {
            children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                "div",
                {
                  className: "flex justify-center items-center h-screen",
                  children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "h1",
                    { children: "Si \xE8 verificato un errore" },
                    void 0,
                    false,
                    {
                      fileName: "app/root.tsx",
                      lineNumber: 43,
                      columnNumber: 11,
                    },
                    this,
                  ),
                },
                void 0,
                false,
                {
                  fileName: "app/root.tsx",
                  lineNumber: 42,
                  columnNumber: 9,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                Scripts,
                {},
                void 0,
                false,
                {
                  fileName: "app/root.tsx",
                  lineNumber: 45,
                  columnNumber: 9,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/root.tsx",
            lineNumber: 41,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/root.tsx",
      lineNumber: 35,
      columnNumber: 10,
    },
    this,
  );
}
_c = ErrorBoundary;
function App() {
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "html",
    {
      lang: "it",
      className: "w-full h-full",
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "head",
          {
            children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                Meta,
                {},
                void 0,
                false,
                {
                  fileName: "app/root.tsx",
                  lineNumber: 53,
                  columnNumber: 9,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                Links,
                {},
                void 0,
                false,
                {
                  fileName: "app/root.tsx",
                  lineNumber: 54,
                  columnNumber: 9,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/root.tsx",
            lineNumber: 52,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "body",
          {
            className: "w-full h-full select-none",
            children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                Outlet,
                {},
                void 0,
                false,
                {
                  fileName: "app/root.tsx",
                  lineNumber: 57,
                  columnNumber: 9,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                ScrollRestoration,
                {},
                void 0,
                false,
                {
                  fileName: "app/root.tsx",
                  lineNumber: 58,
                  columnNumber: 9,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                Scripts,
                {},
                void 0,
                false,
                {
                  fileName: "app/root.tsx",
                  lineNumber: 59,
                  columnNumber: 9,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/root.tsx",
            lineNumber: 56,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/root.tsx",
      lineNumber: 51,
      columnNumber: 10,
    },
    this,
  );
}
_c2 = App;
let _c;
let _c2;
$RefreshReg$(_c, "ErrorBoundary");
$RefreshReg$(_c2, "App");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export { ErrorBoundary, App as default, links, meta };
//# sourceMappingURL=/build/root-IIYAQ7NU.js.map
