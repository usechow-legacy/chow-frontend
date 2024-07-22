import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { Input } from "/build/_shared/chunk-BIPEONUF.js";
import "/build/_shared/chunk-BOXFZXVX.js";
import { require_node } from "/build/_shared/chunk-G7CHZRZX.js";
import "/build/_shared/chunk-GIAAE3CH.js";
import { Button } from "/build/_shared/chunk-JVB3PO4V.js";
import "/build/_shared/chunk-LLYFTH6F.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import "/build/_shared/chunk-UPT2TWCH.js";
import "/build/_shared/chunk-UWV35TSL.js";
import { require_session } from "/build/_shared/chunk-V22J52NZ.js";
import { Form, useActionData, useNavigation } from "/build/_shared/chunk-WQXRAIMQ.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";
import { require_lodash } from "/build/_shared/chunk-Z7H33W4S.js";

// app/routes/_projects.create.tsx
const import_node = __toESM(require_node(), 1);
const import_lodash = __toESM(require_lodash(), 1);
const import_session = __toESM(require_session(), 1);
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/routes/_projects.create.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/routes/_projects.create.tsx",
  );
  import.meta.hot.lastModified = "1709203020627.8816";
}
function CreateProject() {
  let _a;
  let _b;
  let _c2;
  let _d;
  _s();
  const actionData = useActionData();
  const navigation = useNavigation();
  const loading = navigation.state === "submitting";
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "div",
    {
      className: "flex flex-col items-center justify-center w-full h-full space-y-4",
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "h1",
          { className: "text-2xl font-bold text-center", children: "Crea progetto" },
          void 0,
          false,
          {
            fileName: "app/routes/_projects.create.tsx",
            lineNumber: 65,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          Form,
          {
            method: "POST",
            className: "flex flex-col space-y-2 w-96",
            children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                "fieldset",
                {
                  disabled: loading,
                  children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "div",
                    {
                      className: "space-y-4",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                          "div",
                          {
                            className: "flex flex-col space-y-1",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                Input,
                                {
                                  name: "logical_name",
                                  type: "text",
                                  label: "Nome",
                                  placeholder: "Nome del progetto",
                                  defaultValue:
                                    (_a = actionData == null ? void 0 : actionData.fields) == null
                                      ? void 0
                                      : _a.logical_name,
                                },
                                void 0,
                                false,
                                {
                                  fileName: "app/routes/_projects.create.tsx",
                                  lineNumber: 70,
                                  columnNumber: 15,
                                },
                                this,
                              ),
                              ((_b = actionData == null ? void 0 : actionData.fieldErrors) == null
                                ? void 0
                                : _b.logical_name) &&
                                /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                  "span",
                                  { className: "text-sm text-red-500", children: actionData.fieldErrors.logical_name },
                                  void 0,
                                  false,
                                  {
                                    fileName: "app/routes/_projects.create.tsx",
                                    lineNumber: 71,
                                    columnNumber: 57,
                                  },
                                  this,
                                ),
                            ],
                          },
                          void 0,
                          true,
                          {
                            fileName: "app/routes/_projects.create.tsx",
                            lineNumber: 69,
                            columnNumber: 13,
                          },
                          this,
                        ),
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                          "div",
                          {
                            children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                              "div",
                              {
                                className: "flex flex-col space-y-2",
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                    "div",
                                    {
                                      className: "flex flex-col space-y-1",
                                      children: [
                                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                          Input,
                                          {
                                            name: "physical_name",
                                            type: "text",
                                            label: "Nome fisico",
                                            placeholder: "Nome autogenerato",
                                            defaultValue:
                                              (_c2 = actionData == null ? void 0 : actionData.fields) == null
                                                ? void 0
                                                : _c2.logical_name,
                                          },
                                          void 0,
                                          false,
                                          {
                                            fileName: "app/routes/_projects.create.tsx",
                                            lineNumber: 77,
                                            columnNumber: 19,
                                          },
                                          this,
                                        ),
                                        ((_d = actionData == null ? void 0 : actionData.fieldErrors) == null
                                          ? void 0
                                          : _d.physical_name) &&
                                          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                            "span",
                                            {
                                              className: "text-sm text-red-500",
                                              children: actionData.fieldErrors.physical_name,
                                            },
                                            void 0,
                                            false,
                                            {
                                              fileName: "app/routes/_projects.create.tsx",
                                              lineNumber: 78,
                                              columnNumber: 62,
                                            },
                                            this,
                                          ),
                                      ],
                                    },
                                    void 0,
                                    true,
                                    {
                                      fileName: "app/routes/_projects.create.tsx",
                                      lineNumber: 76,
                                      columnNumber: 17,
                                    },
                                    this,
                                  ),
                                  (actionData == null ? void 0 : actionData.formError) &&
                                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                      "span",
                                      { className: "text-sm text-red-500", children: actionData.formError },
                                      void 0,
                                      false,
                                      {
                                        fileName: "app/routes/_projects.create.tsx",
                                        lineNumber: 81,
                                        columnNumber: 43,
                                      },
                                      this,
                                    ),
                                ],
                              },
                              void 0,
                              true,
                              {
                                fileName: "app/routes/_projects.create.tsx",
                                lineNumber: 75,
                                columnNumber: 15,
                              },
                              this,
                            ),
                          },
                          void 0,
                          false,
                          {
                            fileName: "app/routes/_projects.create.tsx",
                            lineNumber: 74,
                            columnNumber: 13,
                          },
                          this,
                        ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "app/routes/_projects.create.tsx",
                      lineNumber: 68,
                      columnNumber: 11,
                    },
                    this,
                  ),
                },
                void 0,
                false,
                {
                  fileName: "app/routes/_projects.create.tsx",
                  lineNumber: 67,
                  columnNumber: 9,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                Button,
                { variant: "primary", type: "submit", disabled: loading, loading, children: "Crea progetto" },
                void 0,
                false,
                {
                  fileName: "app/routes/_projects.create.tsx",
                  lineNumber: 86,
                  columnNumber: 9,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/routes/_projects.create.tsx",
            lineNumber: 66,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/routes/_projects.create.tsx",
      lineNumber: 64,
      columnNumber: 10,
    },
    this,
  );
}
_s(CreateProject, "e3rMULficn7ldQYYArv00m53mwQ=", false, () => [useActionData, useNavigation]);
_c = CreateProject;
let _c;
$RefreshReg$(_c, "CreateProject");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export { CreateProject as default };
//# sourceMappingURL=/build/routes/_projects.create-P5LYFHDZ.js.map
