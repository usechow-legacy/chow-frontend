import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { require_react } from "/build/_shared/chunk-BOXFZXVX.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import { inputMessage_default } from "/build/_shared/chunk-UPT2TWCH.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";
import { require_lodash } from "/build/_shared/chunk-Z7H33W4S.js";

// app/components/ui/input.tsx
const import_react = __toESM(require_react(), 1);
const import_lodash = __toESM(require_lodash(), 1);
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/ui/input.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/ui/input.tsx",
  );
  import.meta.hot.lastModified = "1709203020624.8062";
}
const Input = ({ type, defaultValue = "", label, name, error, icon, placeholder = "", ...props }) => {
  _s();
  const [value, setValue] = (0, import_react.useState)(defaultValue);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "div",
    {
      className: "flex flex-col space-y-2",
      children: [
        buildLabel(label),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "div",
          {
            className: "flex flex-row items-center px-4 py-3 rounded-sm bg-gray-94",
            children: [
              buildIcon(icon),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                "input",
                {
                  ...props,
                  placeholder,
                  value: value != null ? value : "",
                  onChange: (e) => setValue(e.target.value),
                  type,
                  name,
                  className: `w-full outline-none bg-transparent placeholder:text-gray-40 ${
                    import_lodash.default.isNull(icon) && "px-4"
                  }`,
                },
                void 0,
                false,
                {
                  fileName: "app/components/ui/input.tsx",
                  lineNumber: 41,
                  columnNumber: 9,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/components/ui/input.tsx",
            lineNumber: 39,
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
            fileName: "app/components/ui/input.tsx",
            lineNumber: 43,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/components/ui/input.tsx",
      lineNumber: 37,
      columnNumber: 10,
    },
    this,
  );
};
_s(Input, "+di++irDcPspjmhJVP9frUKGzpo=");
_c = Input;
const buildLabel = (label) => {
  if (!label) {
    return null;
  }
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "span",
    { className: "text-xs font-medium text-black", children: label },
    void 0,
    false,
    {
      fileName: "app/components/ui/input.tsx",
      lineNumber: 52,
      columnNumber: 10,
    },
    this,
  );
};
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
          fileName: "app/components/ui/input.tsx",
          lineNumber: 60,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/ui/input.tsx",
      lineNumber: 59,
      columnNumber: 10,
    },
    this,
  );
};
let _c;
$RefreshReg$(_c, "Input");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

export { Input };
//# sourceMappingURL=/build/_shared/chunk-BIPEONUF.js.map
