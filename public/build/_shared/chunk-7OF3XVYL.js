import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { HiOutlineBell } from "/build/_shared/chunk-HNJHG76H.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import { Link, useNavigate } from "/build/_shared/chunk-WQXRAIMQ.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";
import { logo_default } from "/build/_shared/chunk-YWNQ6CTK.js";

// app/components/layout/statusbar.tsx
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/layout/statusbar.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/layout/statusbar.tsx",
  );
  import.meta.hot.lastModified = "1709204364031.1282";
}
function Statusbar({ user }) {
  _s();
  const navigate = useNavigate();
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "div",
    {
      className: "flex flex-row items-center justify-between px-4 py-3 border-b border-gray-94",
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "div",
          {
            className: "flex flex-row items-center space-x-4",
            children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                "div",
                {
                  className: "cursor-pointer",
                  onClick: () => navigate("/"),
                  children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    logo_default,
                    {},
                    void 0,
                    false,
                    {
                      fileName: "app/components/layout/statusbar.tsx",
                      lineNumber: 33,
                      columnNumber: 11,
                    },
                    this,
                  ),
                },
                void 0,
                false,
                {
                  fileName: "app/components/layout/statusbar.tsx",
                  lineNumber: 32,
                  columnNumber: 9,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                "p",
                { children: "Projects" },
                void 0,
                false,
                {
                  fileName: "app/components/layout/statusbar.tsx",
                  lineNumber: 35,
                  columnNumber: 9,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/components/layout/statusbar.tsx",
            lineNumber: 31,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "div",
          {
            className: "flex flex-row items-center space-x-8",
            children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "div",
              {
                className: "flex flex-row items-center space-x-4",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    HiOutlineBell,
                    {},
                    void 0,
                    false,
                    {
                      fileName: "app/components/layout/statusbar.tsx",
                      lineNumber: 39,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "span",
                    { children: `${user.firstname} ${user.lastname}` },
                    void 0,
                    false,
                    {
                      fileName: "app/components/layout/statusbar.tsx",
                      lineNumber: 40,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    Link,
                    {
                      to: "/auth/logout",
                      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                        "div",
                        {
                          className:
                            "flex flex-row items-center justify-center text-sm font-medium rounded-lg bg-gray-94 w-9 h-9",
                          children: `${user.firstname.charAt(0)}${user.lastname.charAt(0)}`,
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/components/layout/statusbar.tsx",
                          lineNumber: 42,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/layout/statusbar.tsx",
                      lineNumber: 41,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/layout/statusbar.tsx",
                lineNumber: 38,
                columnNumber: 9,
              },
              this,
            ),
          },
          void 0,
          false,
          {
            fileName: "app/components/layout/statusbar.tsx",
            lineNumber: 37,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/components/layout/statusbar.tsx",
      lineNumber: 30,
      columnNumber: 10,
    },
    this,
  );
}
_s(Statusbar, "CzcTeTziyjMsSrAVmHuCCb6+Bfg=", false, () => [useNavigate]);
_c = Statusbar;
let _c;
$RefreshReg$(_c, "Statusbar");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

export { Statusbar };
//# sourceMappingURL=/build/_shared/chunk-7OF3XVYL.js.map
