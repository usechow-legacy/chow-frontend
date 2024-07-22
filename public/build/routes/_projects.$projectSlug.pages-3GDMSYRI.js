import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import "/build/_shared/chunk-3OA7EPJI.js";
import { pages_store_default } from "/build/_shared/chunk-35OGGMIG.js";
import { getFieldType } from "/build/_shared/chunk-73VVEJMQ.js";
import { require_react } from "/build/_shared/chunk-BOXFZXVX.js";
import { ModelPageDialog, ModelsSidebar } from "/build/_shared/chunk-DIQ3WOQH.js";
import "/build/_shared/chunk-E4GXXL6C.js";
import "/build/_shared/chunk-EBXPWJPY.js";
import { require_node } from "/build/_shared/chunk-G7CHZRZX.js";
import "/build/_shared/chunk-GIAAE3CH.js";
import { HiEllipsisVertical, HiPlus } from "/build/_shared/chunk-HNJHG76H.js";
import { Button, actions_constants_default } from "/build/_shared/chunk-JVB3PO4V.js";
import "/build/_shared/chunk-LLYFTH6F.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import "/build/_shared/chunk-TDETTBEG.js";
import "/build/_shared/chunk-TXTFUIFL.js";
import "/build/_shared/chunk-UPT2TWCH.js";
import "/build/_shared/chunk-UWV35TSL.js";
import { require_session } from "/build/_shared/chunk-V22J52NZ.js";
import { Dialog } from "/build/_shared/chunk-WBSKMFFV.js";
import { Outlet, useLoaderData, useNavigate, useSearchParams } from "/build/_shared/chunk-WQXRAIMQ.js";
import { Input } from "/build/_shared/chunk-X22ZLMVK.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";

// app/routes/_projects.$projectSlug.pages.tsx
const import_node = __toESM(require_node(), 1);
const import_session = __toESM(require_session(), 1);

// app/components/pages/page.dialog.tsx
const import_react = __toESM(require_react(), 1);
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/pages/page.dialog.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/pages/page.dialog.tsx",
  );
  import.meta.hot.lastModified = "1709204364034.172";
}
const PageDialog = ({ title }) => {
  let _a;
  _s();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currentPage = pages_store_default((state) => state.currentPage);
  (0, import_react.useEffect)(() => {
    console.log(currentPage);
  }, [currentPage]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    Dialog,
    {
      title,
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
        "div",
        {
          className: "space-y-6 pt-4",
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "div",
              {
                className: "grid grid-cols-2 gap-8",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "div",
                    {
                      className: "w-96",
                      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                        Input,
                        {
                          label: "Nome",
                          placeholder: "Nome della pagina",
                          type: "text",
                          value: "",
                          setValue: (value) => {
                            throw new Error("Function not implemented.");
                          },
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/components/pages/page.dialog.tsx",
                          lineNumber: 45,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/pages/page.dialog.tsx",
                      lineNumber: 44,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "div",
                    {
                      className: "w-96",
                      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                        Input,
                        {
                          label: "Descrizione",
                          placeholder: "Descrizione della pagina",
                          type: "text",
                          value: "",
                          setValue: (value) => {
                            throw new Error("Function not implemented.");
                          },
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/components/pages/page.dialog.tsx",
                          lineNumber: 51,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/pages/page.dialog.tsx",
                      lineNumber: 50,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/pages/page.dialog.tsx",
                lineNumber: 43,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "div",
              { className: "w-full h-px bg-gray-94" },
              void 0,
              false,
              {
                fileName: "app/components/pages/page.dialog.tsx",
                lineNumber: 57,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "div",
              {
                className: "space-y-4",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "div",
                    {
                      className: "flex flex-row justify-between items-center",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                          "h3",
                          { className: "font-semibold leading-none text-black", children: "I tuoi campi" },
                          void 0,
                          false,
                          {
                            fileName: "app/components/pages/page.dialog.tsx",
                            lineNumber: 61,
                            columnNumber: 13,
                          },
                          this,
                        ),
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                          "button",
                          {
                            type: "button",
                            className:
                              "flex flex-row items-center space-x-2 text-gray-40 hover:text-black transition-colors duration-300",
                            onClick: () => {
                              searchParams.delete(actions_constants_default.EDIT_PAGE);
                              searchParams.append("action", actions_constants_default.SELECT_FIELD_TYPE);
                              searchParams.append("type", "pages");
                              searchParams.append("page_id", "1");
                              navigate(`?${searchParams.toString()}`);
                            },
                            children: [
                              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                HiPlus,
                                {},
                                void 0,
                                false,
                                {
                                  fileName: "app/components/pages/page.dialog.tsx",
                                  lineNumber: 72,
                                  columnNumber: 15,
                                },
                                this,
                              ),
                              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                "p",
                                { className: "text-xs", children: "Aggiungi un campo" },
                                void 0,
                                false,
                                {
                                  fileName: "app/components/pages/page.dialog.tsx",
                                  lineNumber: 73,
                                  columnNumber: 15,
                                },
                                this,
                              ),
                            ],
                          },
                          void 0,
                          true,
                          {
                            fileName: "app/components/pages/page.dialog.tsx",
                            lineNumber: 65,
                            columnNumber: 13,
                          },
                          this,
                        ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "app/components/pages/page.dialog.tsx",
                      lineNumber: 60,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "div",
                    {
                      className: "grid grid-cols-2 gap-8",
                      children:
                        (_a = currentPage == null ? void 0 : currentPage.fields) == null
                          ? void 0
                          : _a.map((field) =>
                              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                "div",
                                {
                                  className: "flex flex-row items-center rounded-lg",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                      "div",
                                      {
                                        className: "flex flex-row -space-x-4 text-gray-40",
                                        children: [
                                          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                            HiEllipsisVertical,
                                            { size: 20 },
                                            void 0,
                                            false,
                                            {
                                              fileName: "app/components/pages/page.dialog.tsx",
                                              lineNumber: 80,
                                              columnNumber: 19,
                                            },
                                            this,
                                          ),
                                          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                            HiEllipsisVertical,
                                            { size: 20 },
                                            void 0,
                                            false,
                                            {
                                              fileName: "app/components/pages/page.dialog.tsx",
                                              lineNumber: 81,
                                              columnNumber: 19,
                                            },
                                            this,
                                          ),
                                        ],
                                      },
                                      void 0,
                                      true,
                                      {
                                        fileName: "app/components/pages/page.dialog.tsx",
                                        lineNumber: 79,
                                        columnNumber: 17,
                                      },
                                      this,
                                    ),
                                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                      "div",
                                      {
                                        className:
                                          "hover:bg-gray-94 cursor-pointer flex flex-row w-full items-center rounded-lg transition-colors duration-200 pr-2",
                                        children: [
                                          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                            "div",
                                            {
                                              className: "flex flex-row space-x-4 w-full",
                                              children: [
                                                /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                                  "div",
                                                  {
                                                    className:
                                                      "flex items-center justify-center w-10 h-10 border-l-2 rounded bg-gray-94 border-primary",
                                                    children: getFieldType({
                                                      type: field.type,
                                                    }).icon,
                                                  },
                                                  void 0,
                                                  false,
                                                  {
                                                    fileName: "app/components/pages/page.dialog.tsx",
                                                    lineNumber: 86,
                                                    columnNumber: 21,
                                                  },
                                                  this,
                                                ),
                                                /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                                  "div",
                                                  {
                                                    className: "flex flex-row items-center",
                                                    children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                                      "div",
                                                      {
                                                        className: "flex flex-row items-baseline space-x-2",
                                                        children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                                          "h2",
                                                          { className: "text-black", children: field.logical_name },
                                                          void 0,
                                                          false,
                                                          {
                                                            fileName: "app/components/pages/page.dialog.tsx",
                                                            lineNumber: 94,
                                                            columnNumber: 25,
                                                          },
                                                          this,
                                                        ),
                                                      },
                                                      void 0,
                                                      false,
                                                      {
                                                        fileName: "app/components/pages/page.dialog.tsx",
                                                        lineNumber: 93,
                                                        columnNumber: 23,
                                                      },
                                                      this,
                                                    ),
                                                  },
                                                  void 0,
                                                  false,
                                                  {
                                                    fileName: "app/components/pages/page.dialog.tsx",
                                                    lineNumber: 92,
                                                    columnNumber: 21,
                                                  },
                                                  this,
                                                ),
                                              ],
                                            },
                                            void 0,
                                            true,
                                            {
                                              fileName: "app/components/pages/page.dialog.tsx",
                                              lineNumber: 85,
                                              columnNumber: 19,
                                            },
                                            this,
                                          ),
                                          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                            "div",
                                            {
                                              children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                                "p",
                                                {
                                                  className:
                                                    "inline-block px-2 py-1 text-xs text-black rounded bg-gray-94 whitespace-nowrap",
                                                  children: getFieldType({
                                                    type: field.type,
                                                  }).label,
                                                },
                                                void 0,
                                                false,
                                                {
                                                  fileName: "app/components/pages/page.dialog.tsx",
                                                  lineNumber: 100,
                                                  columnNumber: 21,
                                                },
                                                this,
                                              ),
                                            },
                                            void 0,
                                            false,
                                            {
                                              fileName: "app/components/pages/page.dialog.tsx",
                                              lineNumber: 99,
                                              columnNumber: 19,
                                            },
                                            this,
                                          ),
                                        ],
                                      },
                                      void 0,
                                      true,
                                      {
                                        fileName: "app/components/pages/page.dialog.tsx",
                                        lineNumber: 84,
                                        columnNumber: 17,
                                      },
                                      this,
                                    ),
                                  ],
                                },
                                field.id,
                                true,
                                {
                                  fileName: "app/components/pages/page.dialog.tsx",
                                  lineNumber: 78,
                                  columnNumber: 48,
                                },
                                this,
                              ),
                            ),
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/pages/page.dialog.tsx",
                      lineNumber: 77,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/pages/page.dialog.tsx",
                lineNumber: 59,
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
                    Button,
                    {
                      variant: "secondary",
                      type: "button",
                      onClick: () => console.log("Annulla"),
                      children: "Annulla",
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/pages/page.dialog.tsx",
                      lineNumber: 112,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    Button,
                    { type: "submit", name: "action", loading: false, children: "Salva" },
                    void 0,
                    false,
                    {
                      fileName: "app/components/pages/page.dialog.tsx",
                      lineNumber: 116,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/pages/page.dialog.tsx",
                lineNumber: 111,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/pages/page.dialog.tsx",
          lineNumber: 42,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/pages/page.dialog.tsx",
      lineNumber: 41,
      columnNumber: 10,
    },
    this,
  );
};
_s(PageDialog, "5UBiB37/26UEKIH/ah0LbBasSJM=", false, () => [useNavigate, useSearchParams, pages_store_default]);
_c = PageDialog;
const page_dialog_default = PageDialog;
let _c;
$RefreshReg$(_c, "PageDialog");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/routes/_projects.$projectSlug.pages.tsx
const import_jsx_dev_runtime2 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/routes/_projects.$projectSlug.pages.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s2 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/routes/_projects.$projectSlug.pages.tsx",
  );
  import.meta.hot.lastModified = "1707482591347.861";
}
function Pages() {
  _s2();
  const { sections } = useLoaderData();
  const [searchParams] = useSearchParams();
  return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
    "div",
    {
      className: "flex flex-row w-full h-full",
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
          ModelsSidebar,
          { title: "Pages", sections, type: "pages" },
          void 0,
          false,
          {
            fileName: "app/routes/_projects.$projectSlug.pages.tsx",
            lineNumber: 80,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
          Outlet,
          {},
          void 0,
          false,
          {
            fileName: "app/routes/_projects.$projectSlug.pages.tsx",
            lineNumber: 81,
            columnNumber: 7,
          },
          this,
        ),
        searchParams.get(actions_constants_default.EDIT_PAGE) &&
          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
            page_dialog_default,
            { title: "About" },
            void 0,
            false,
            {
              fileName: "app/routes/_projects.$projectSlug.pages.tsx",
              lineNumber: 83,
              columnNumber: 47,
            },
            this,
          ),
        searchParams.get("action") === actions_constants_default.ADD_PAGE &&
          searchParams.get("section") !== void 0 &&
          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
            ModelPageDialog,
            {
              action: actions_constants_default.ADD_PAGE,
              section: {
                id: sections.find((section) => section.id === Number.parseInt(searchParams.get("section"))).id,
                label: sections.find((section) => section.id === Number.parseInt(searchParams.get("section")))
                  .logical_name,
              },
            },
            void 0,
            false,
            {
              fileName: "app/routes/_projects.$projectSlug.pages.tsx",
              lineNumber: 85,
              columnNumber: 104,
            },
            this,
          ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/routes/_projects.$projectSlug.pages.tsx",
      lineNumber: 79,
      columnNumber: 10,
    },
    this,
  );
}
_s2(Pages, "iHBLxRK4phtiOtGCTLpc7LyDaMg=", false, () => [useLoaderData, useSearchParams]);
_c2 = Pages;
let _c2;
$RefreshReg$(_c2, "Pages");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export { Pages as default };
//# sourceMappingURL=/build/routes/_projects.$projectSlug.pages-3GDMSYRI.js.map
