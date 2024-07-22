import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import { inputMessage_default } from "/build/_shared/chunk-UPT2TWCH.js";
import { Label } from "/build/_shared/chunk-WBSKMFFV.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";

// app/components/core/textarea.tsx
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/core/textarea.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/core/textarea.tsx",
  );
  import.meta.hot.lastModified = "1707482591335.7007";
}
function TextArea({
  defaultValue = "",
  label,
  name,
  error,
  icon,
  action,
  disabled,
  placeholder,
  onChange,
  value,
  setValue,
  required = false,
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "div",
    {
      children: [
        label &&
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
            Label,
            {
              children: [
                label,
                required &&
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "span",
                    { className: "text-error ml-0.5", children: "*" },
                    void 0,
                    false,
                    {
                      fileName: "app/components/core/textarea.tsx",
                      lineNumber: 41,
                      columnNumber: 24,
                    },
                    this,
                  ),
              ],
            },
            void 0,
            true,
            {
              fileName: "app/components/core/textarea.tsx",
              lineNumber: 39,
              columnNumber: 17,
            },
            this,
          ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "div",
          {
            className: `flex flex-row items-center px-4 py-3 border border-gray-84 rounded-lg ${
              disabled && "bg-gray-94"
            }`,
            children: [
              buildIcon(icon),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                "textarea",
                {
                  ...props,
                  disabled,
                  name,
                  placeholder,
                  value,
                  onChange: (e) => setValue(e.target.value),
                  className: `w-full outline-none bg-transparent placeholder:text-gray-40 text-sm ${
                    disabled && "text-gray"
                  }`,
                },
                void 0,
                false,
                {
                  fileName: "app/components/core/textarea.tsx",
                  lineNumber: 45,
                  columnNumber: 9,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                "div",
                { className: "text-gray", children: action },
                void 0,
                false,
                {
                  fileName: "app/components/core/textarea.tsx",
                  lineNumber: 46,
                  columnNumber: 9,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/components/core/textarea.tsx",
            lineNumber: 43,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "div",
          { className: "h-1" },
          void 0,
          false,
          {
            fileName: "app/components/core/textarea.tsx",
            lineNumber: 49,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          inputMessage_default,
          { error, type: "error" },
          void 0,
          false,
          {
            fileName: "app/components/core/textarea.tsx",
            lineNumber: 50,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/components/core/textarea.tsx",
      lineNumber: 38,
      columnNumber: 10,
    },
    this,
  );
}
_c = TextArea;
const buildIcon = (icon) => {
  if (!icon) {
    return null;
  }
  const Icon = icon;
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "div",
    {
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
        Icon,
        { className: "mr-3 text-black ", size: 16 },
        void 0,
        false,
        {
          fileName: "app/components/core/textarea.tsx",
          lineNumber: 60,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/core/textarea.tsx",
      lineNumber: 59,
      columnNumber: 10,
    },
    this,
  );
};
let _c;
$RefreshReg$(_c, "TextArea");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

export { TextArea };
//# sourceMappingURL=/build/_shared/chunk-E4GXXL6C.js.map
