import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import "/build/_shared/chunk-4LDC6MNX.js";
import { pages_store_default } from "/build/_shared/chunk-35OGGMIG.js";
import { getAllFieldTypes } from "/build/_shared/chunk-73VVEJMQ.js";
import { require_react } from "/build/_shared/chunk-BOXFZXVX.js";
import "/build/_shared/chunk-E4GXXL6C.js";
import "/build/_shared/chunk-EBXPWJPY.js";
import { FieldSwitch } from "/build/_shared/chunk-FU7KXYB4.js";
import { require_node } from "/build/_shared/chunk-G7CHZRZX.js";
import "/build/_shared/chunk-GIAAE3CH.js";
import "/build/_shared/chunk-HNJHG76H.js";
import { Button, actions_constants_default } from "/build/_shared/chunk-JVB3PO4V.js";
import { FieldDialog, FieldType } from "/build/_shared/chunk-KLDRL4B6.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import "/build/_shared/chunk-TDETTBEG.js";
import "/build/_shared/chunk-UPT2TWCH.js";
import "/build/_shared/chunk-UWV35TSL.js";
import { require_session } from "/build/_shared/chunk-V22J52NZ.js";
import { Dialog } from "/build/_shared/chunk-WBSKMFFV.js";
import { useLoaderData, useNavigate, useSearchParams } from "/build/_shared/chunk-WQXRAIMQ.js";
import "/build/_shared/chunk-X22ZLMVK.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";
import "/build/_shared/chunk-Z7H33W4S.js";

// app/routes/_projects.$projectSlug.pages.$slug.tsx
const import_node = __toESM(require_node(), 1);
const import_react4 = __toESM(require_react(), 1);

// app/components/models/editor/dialogs/field/selectFieldType.tsx
const import_react2 = __toESM(require_react(), 1);
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/models/editor/dialogs/field/selectFieldType.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/models/editor/dialogs/field/selectFieldType.tsx",
  );
  import.meta.hot.lastModified = "1707482591339.5261";
}
function SelectFieldTypeDialog({ url }) {
  _s();
  const navigate = useNavigate();
  const [selected, setSelected] = (0, import_react2.useState)(0);
  const [searchParams] = useSearchParams();
  function handleSelection(id) {
    setSelected(id);
  }
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    Dialog,
    {
      title: "Seleziona il tipo del campo",
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
        "div",
        {
          className: "space-y-6",
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "input",
              { type: "hidden", name: "action", value: actions_constants_default.SELECT_FIELD_TYPE },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/field/selectFieldType.tsx",
                lineNumber: 41,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "div",
              {
                className: "grid w-full grid-cols-2 gap-4",
                children: getAllFieldTypes({
                  size: 32,
                }).map((fieldType) =>
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    FieldType,
                    { id: fieldType.id, selected, onClick: handleSelection },
                    fieldType.id,
                    false,
                    {
                      fileName: "app/components/models/editor/dialogs/field/selectFieldType.tsx",
                      lineNumber: 46,
                      columnNumber: 29,
                    },
                    this,
                  ),
                ),
              },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/field/selectFieldType.tsx",
                lineNumber: 43,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "div",
              {
                className: "flex flex-row justify-end space-x-4",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "div",
                    {
                      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                        Button,
                        {
                          variant: "secondary",
                          type: "button",
                          onClick: () => {
                            navigate(-1);
                          },
                          children: "Annulla",
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/components/models/editor/dialogs/field/selectFieldType.tsx",
                          lineNumber: 51,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/models/editor/dialogs/field/selectFieldType.tsx",
                      lineNumber: 50,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "div",
                    {
                      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                        Button,
                        {
                          type: "button",
                          onClick: (event) => {
                            searchParams.delete("action");
                            searchParams.append("action", actions_constants_default.ADD_FIELD);
                            searchParams.append("field_type", selected.toString());
                            navigate(`?${searchParams.toString()}`);
                          },
                          children: "Avanti",
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/components/models/editor/dialogs/field/selectFieldType.tsx",
                          lineNumber: 59,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/models/editor/dialogs/field/selectFieldType.tsx",
                      lineNumber: 58,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/models/editor/dialogs/field/selectFieldType.tsx",
                lineNumber: 49,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/models/editor/dialogs/field/selectFieldType.tsx",
          lineNumber: 40,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/models/editor/dialogs/field/selectFieldType.tsx",
      lineNumber: 39,
      columnNumber: 10,
    },
    this,
  );
}
_s(SelectFieldTypeDialog, "Z/9vn2gB2FVwcKiNSGZNLf64hgI=", false, () => [useNavigate, useSearchParams]);
_c = SelectFieldTypeDialog;
let _c;
$RefreshReg$(_c, "SelectFieldTypeDialog");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/routes/_projects.$projectSlug.pages.$slug.tsx
const import_session = __toESM(require_session(), 1);
const import_jsx_dev_runtime2 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/routes/_projects.$projectSlug.pages.$slug.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s2 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/routes/_projects.$projectSlug.pages.$slug.tsx",
  );
  import.meta.hot.lastModified = "1707482591347.055";
}
function ContentEditor() {
  let _a;
  _s2();
  const [searchParams] = useSearchParams();
  const { url, page, models } = useLoaderData();
  const navigate = useNavigate();
  const setCurrentPage = pages_store_default((state) => state.setCurrentPage);
  (0, import_react4.useEffect)(() => {
    setCurrentPage(page);
  }, [page]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
    "div",
    {
      className: "flex flex-col w-full h-full",
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
          "div",
          {
            className: "flex flex-row items-center justify-between px-8 py-6 border-b border-gray-94",
            children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                "div",
                {
                  className: "flex flex-col space-y-3",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                      "div",
                      {
                        className: "flex flex-row items-baseline space-x-2",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                            "h3",
                            { className: "font-semibold leading-none text-black", children: page.logical_name },
                            void 0,
                            false,
                            {
                              fileName: "app/routes/_projects.$projectSlug.pages.$slug.tsx",
                              lineNumber: 118,
                              columnNumber: 13,
                            },
                            this,
                          ),
                          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                            "h4",
                            { className: "text-sm leading-none text-gray-84", children: ["#", page.physical_name] },
                            void 0,
                            true,
                            {
                              fileName: "app/routes/_projects.$projectSlug.pages.$slug.tsx",
                              lineNumber: 121,
                              columnNumber: 13,
                            },
                            this,
                          ),
                        ],
                      },
                      void 0,
                      true,
                      {
                        fileName: "app/routes/_projects.$projectSlug.pages.$slug.tsx",
                        lineNumber: 117,
                        columnNumber: 11,
                      },
                      this,
                    ),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                      "p",
                      { className: "text-black text-opacity-70", children: page.description },
                      void 0,
                      false,
                      {
                        fileName: "app/routes/_projects.$projectSlug.pages.$slug.tsx",
                        lineNumber: 125,
                        columnNumber: 11,
                      },
                      this,
                    ),
                  ],
                },
                void 0,
                true,
                {
                  fileName: "app/routes/_projects.$projectSlug.pages.$slug.tsx",
                  lineNumber: 116,
                  columnNumber: 9,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                "div",
                {
                  className: "flex flex-row space-x-4",
                  children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                    Button,
                    {
                      variant: "primary",
                      onClick: () => {
                        searchParams.append(actions_constants_default.EDIT_PAGE, "1");
                        navigate(`?${searchParams.toString()}`);
                      },
                      children: "Modifica",
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/_projects.$projectSlug.pages.$slug.tsx",
                      lineNumber: 128,
                      columnNumber: 11,
                    },
                    this,
                  ),
                },
                void 0,
                false,
                {
                  fileName: "app/routes/_projects.$projectSlug.pages.$slug.tsx",
                  lineNumber: 127,
                  columnNumber: 9,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/routes/_projects.$projectSlug.pages.$slug.tsx",
            lineNumber: 115,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
          "div",
          {
            className: "grid grid-cols-2 gap-8 p-8",
            children:
              (_a = page.fields) == null
                ? void 0
                : _a.map((field) =>
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                      FieldSwitch,
                      {
                        source: "pages",
                        url: "",
                        field,
                        values: {},
                        setValues: (value) => {
                          throw new Error("Function not implemented.");
                        },
                      },
                      field.id,
                      false,
                      {
                        fileName: "app/routes/_projects.$projectSlug.pages.$slug.tsx",
                        lineNumber: 138,
                        columnNumber: 36,
                      },
                      this,
                    ),
                  ),
          },
          void 0,
          false,
          {
            fileName: "app/routes/_projects.$projectSlug.pages.$slug.tsx",
            lineNumber: 137,
            columnNumber: 7,
          },
          this,
        ),
        searchParams.get("action") === actions_constants_default.SELECT_FIELD_TYPE &&
          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
            SelectFieldTypeDialog,
            { url },
            void 0,
            false,
            {
              fileName: "app/routes/_projects.$projectSlug.pages.$slug.tsx",
              lineNumber: 143,
              columnNumber: 68,
            },
            this,
          ),
        searchParams.get("action") === actions_constants_default.ADD_FIELD &&
          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
            FieldDialog,
            { url, title: "Aggiungi un nuovo campo", action: actions_constants_default.ADD_FIELD, models },
            void 0,
            false,
            {
              fileName: "app/routes/_projects.$projectSlug.pages.$slug.tsx",
              lineNumber: 145,
              columnNumber: 60,
            },
            this,
          ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/routes/_projects.$projectSlug.pages.$slug.tsx",
      lineNumber: 114,
      columnNumber: 10,
    },
    this,
  );
}
_s2(ContentEditor, "fE3lRdyQqlZaPx7friHab9Rnp9A=", false, () => [
  useSearchParams,
  useLoaderData,
  useNavigate,
  pages_store_default,
]);
_c2 = ContentEditor;
let _c2;
$RefreshReg$(_c2, "ContentEditor");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export { ContentEditor as default };
//# sourceMappingURL=/build/routes/_projects.$projectSlug.pages.$slug-C7KMAJRI.js.map
