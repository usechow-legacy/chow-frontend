import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";

// app/components/core/button.tsx
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/core/button.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/core/button.tsx",
  );
  import.meta.hot.lastModified = "1680696239890.314";
}
function Button({
  children,
  variant = "primary",
  type = "submit",
  loading = false,
  disabled = false,
  className = "",
  name,
  value,
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "button",
    {
      ...props,
      type,
      disabled: disabled || loading,
      name,
      value,
      className: `${className} rounded-lg outline-none text-sm px-8 py-2 border whitespace-nowrap border-black select-none
      ${variant === "primary" && "bg-black text-white hover:bg-opacity-90 transition"}
      ${
        variant === "secondary" &&
        "transition-colors bg-white text-black hover:bg-opacity-50 border-gray-84 hover:bg-gray-84"
      }
      ${
        variant === "error" &&
        "transition-colors bg-white text-error hover:bg-error hover:bg-opacity-5 active:bg-opacity-10 border-error"
      }
      ${disabled || loading ? "cursor-not-allowed" : "hover:bg-neutral-800"}`,
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
        "div",
        {
          className: "relative",
          children: [
            loading &&
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                "div",
                {
                  className: "absolute flex items-center justify-center w-full h-full",
                  children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "div",
                    {
                      className: `w-4 h-4 border-b-2 rounded-full animate-spin ${
                        variant === "primary" && "border-white"
                      }
              ${variant === "secondary" && "border-black"}
              ${variant === "error" && "border-error"}`,
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/core/button.tsx",
                      lineNumber: 39,
                      columnNumber: 13,
                    },
                    this,
                  ),
                },
                void 0,
                false,
                {
                  fileName: "app/components/core/button.tsx",
                  lineNumber: 38,
                  columnNumber: 21,
                },
                this,
              ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "div",
              {
                className: `${loading && "invisible"}`,
                children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                  "p",
                  { className: "text-sm", children },
                  void 0,
                  false,
                  {
                    fileName: "app/components/core/button.tsx",
                    lineNumber: 44,
                    columnNumber: 11,
                  },
                  this,
                ),
              },
              void 0,
              false,
              {
                fileName: "app/components/core/button.tsx",
                lineNumber: 43,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/core/button.tsx",
          lineNumber: 37,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/core/button.tsx",
      lineNumber: 32,
      columnNumber: 10,
    },
    this,
  );
}
_c = Button;
let _c;
$RefreshReg$(_c, "Button");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/constants/actions.constants.ts
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/constants/actions.constants.ts",
  );
  import.meta.hot.lastModified = "1709158991119.79";
}
const Actions = /* @__PURE__ */ ((Actions2) => {
  Actions2.ADD_PROJECT = "add_project";
  Actions2.READ_INVITES = "read_invites";
  Actions2.SEND_INVITES = "add_invite";
  Actions2.ADD_MODEL = "add_model";
  Actions2.EDIT_MODEL = "edit_model";
  Actions2.DELETE_MODEL = "delete_model";
  Actions2.ADD_PAGE = "add_page";
  Actions2.EDIT_PAGE = "edit_page";
  Actions2.ADD_SECTION = "add_section";
  Actions2.EDIT_SECTION = "edit_section";
  Actions2.DELETE_SECTION = "delete_section";
  Actions2.SELECT_FIELD_TYPE = "select_field_type";
  Actions2.ADD_FIELD = "add_field";
  Actions2.EDIT_FIELD = "edit_field";
  Actions2.DELETE_FIELD = "delete_field";
  Actions2.ADD_CONTENT = "add_content";
  Actions2.EDIT_CONTENT = "edit_content";
  Actions2.DELETE_CONTENT = "delete_content";
  Actions2.SELECT_MEDIA = "select_media";
  Actions2.ADD_MEDIA = "add_media";
  Actions2.EDIT_MEDIA = "edit_media";
  Actions2.DELETE_MEDIA = "delete_media";
  Actions2.OPEN_RICH_TEXT_EDITOR = "open_rich_text_editor";
  return Actions2;
})(Actions || {});
const actions_constants_default = Actions;

export { Button, actions_constants_default };
//# sourceMappingURL=/build/_shared/chunk-JVB3PO4V.js.map
