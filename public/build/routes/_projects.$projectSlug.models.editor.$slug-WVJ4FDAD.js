import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { models_store_default } from "/build/_shared/chunk-3OA7EPJI.js";
import "/build/_shared/chunk-4LDC6MNX.js";
import { getAllFieldTypes, getFieldType } from "/build/_shared/chunk-73VVEJMQ.js";
import { require_react } from "/build/_shared/chunk-BOXFZXVX.js";
import "/build/_shared/chunk-E4GXXL6C.js";
import "/build/_shared/chunk-EBXPWJPY.js";
import { require_node } from "/build/_shared/chunk-G7CHZRZX.js";
import "/build/_shared/chunk-GIAAE3CH.js";
import { HiOutlineCog6Tooth } from "/build/_shared/chunk-HNJHG76H.js";
import { Button, actions_constants_default } from "/build/_shared/chunk-JVB3PO4V.js";
import { FieldDialog, FieldType } from "/build/_shared/chunk-KLDRL4B6.js";
import "/build/_shared/chunk-LLYFTH6F.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import { editor_store_default } from "/build/_shared/chunk-TDETTBEG.js";
import "/build/_shared/chunk-UPT2TWCH.js";
import "/build/_shared/chunk-UWV35TSL.js";
import { require_session } from "/build/_shared/chunk-V22J52NZ.js";
import { Dialog } from "/build/_shared/chunk-WBSKMFFV.js";
import { useLoaderData } from "/build/_shared/chunk-WQXRAIMQ.js";
import "/build/_shared/chunk-X22ZLMVK.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";
import "/build/_shared/chunk-Z7H33W4S.js";

// app/routes/_projects.$projectSlug.models.editor.$slug.tsx
const import_node = __toESM(require_node(), 1);

// app/components/models/editor/field/index.tsx
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/models/editor/field/index.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/models/editor/field/index.tsx",
  );
  import.meta.hot.lastModified = "1709204364033.6125";
}
function Field({ id, logicalName, physicalName, description, type, field }) {
  _s();
  const { fieldEditor, selectFieldType } = editor_store_default((state) => state);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "div",
    {
      onClick: () => {
        fieldEditor.setAction(actions_constants_default.EDIT_FIELD);
        fieldEditor.setCurrentField(field);
        fieldEditor.setValues({
          ...fieldEditor.values,
          ...field,
        });
        selectFieldType.setSelected(type);
        fieldEditor.setIsOpen(true);
      },
      className:
        "flex flex-row items-center justify-between w-full px-4 py-4 transition-colors rounded-lg cursor-pointer hover:bg-gray-94 hover:bg-opacity-50",
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "div",
          {
            className: "flex flex-row w-2/6",
            children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                "div",
                {
                  className: "flex items-center justify-center w-10 h-10 border-l-2 rounded bg-gray-94 border-primary",
                  children: getFieldType({
                    type,
                  }).icon,
                },
                void 0,
                false,
                {
                  fileName: "app/components/models/editor/field/index.tsx",
                  lineNumber: 50,
                  columnNumber: 9,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                "div",
                { className: "w-4" },
                void 0,
                false,
                {
                  fileName: "app/components/models/editor/field/index.tsx",
                  lineNumber: 55,
                  columnNumber: 9,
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
                      children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                          "h2",
                          { className: "text-black", children: logicalName },
                          void 0,
                          false,
                          {
                            fileName: "app/components/models/editor/field/index.tsx",
                            lineNumber: 58,
                            columnNumber: 13,
                          },
                          this,
                        ),
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                          "h4",
                          { className: "text-sm text-gray-84", children: `#${physicalName}` },
                          void 0,
                          false,
                          {
                            fileName: "app/components/models/editor/field/index.tsx",
                            lineNumber: 59,
                            columnNumber: 13,
                          },
                          this,
                        ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "app/components/models/editor/field/index.tsx",
                      lineNumber: 57,
                      columnNumber: 11,
                    },
                    this,
                  ),
                },
                void 0,
                false,
                {
                  fileName: "app/components/models/editor/field/index.tsx",
                  lineNumber: 56,
                  columnNumber: 9,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/components/models/editor/field/index.tsx",
            lineNumber: 49,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "div",
          {
            className: "w-1/6",
            children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "p",
              {
                className: "inline-block px-2 py-1 text-xs text-black rounded bg-gray-94",
                children: getFieldType({
                  type,
                }).label,
              },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/field/index.tsx",
                lineNumber: 65,
                columnNumber: 9,
              },
              this,
            ),
          },
          void 0,
          false,
          {
            fileName: "app/components/models/editor/field/index.tsx",
            lineNumber: 64,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "div",
          {
            className: "w-3/6",
            children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "p",
              { className: "text-left text-black text-opacity-70", children: description },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/field/index.tsx",
                lineNumber: 73,
                columnNumber: 9,
              },
              this,
            ),
          },
          void 0,
          false,
          {
            fileName: "app/components/models/editor/field/index.tsx",
            lineNumber: 72,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "div",
          {
            children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              HiOutlineCog6Tooth,
              {},
              void 0,
              false,
              {
                fileName: "app/components/models/editor/field/index.tsx",
                lineNumber: 77,
                columnNumber: 9,
              },
              this,
            ),
          },
          void 0,
          false,
          {
            fileName: "app/components/models/editor/field/index.tsx",
            lineNumber: 76,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/components/models/editor/field/index.tsx",
      lineNumber: 39,
      columnNumber: 10,
    },
    this,
  );
}
_s(Field, "c9vx8X30sxKErPLVuuP6jrJ5D6g=", false, () => [editor_store_default]);
_c = Field;
let _c;
$RefreshReg$(_c, "Field");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/routes/_projects.$projectSlug.models.editor.$slug.tsx
const import_session = __toESM(require_session(), 1);
const import_react2 = __toESM(require_react(), 1);
const import_jsx_dev_runtime2 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/routes/_projects.$projectSlug.models.editor.$slug.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s2 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
  );
  import.meta.hot.lastModified = "1707482591346.451";
}
function Model() {
  _s2();
  const { model, models } = useLoaderData();
  const setModels = models_store_default((state) => state.setModels);
  const { modelDialogState, ...editorState } = editor_store_default((state) => state);
  (0, import_react2.useEffect)(() => {
    setModels(models);
  }, [models, setModels]);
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
                            { className: "font-semibold leading-none text-black", children: model.logical_name },
                            void 0,
                            false,
                            {
                              fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
                              lineNumber: 123,
                              columnNumber: 13,
                            },
                            this,
                          ),
                          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                            "h4",
                            { className: "text-sm leading-none text-gray-84", children: ["#", model.physical_name] },
                            void 0,
                            true,
                            {
                              fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
                              lineNumber: 126,
                              columnNumber: 13,
                            },
                            this,
                          ),
                        ],
                      },
                      void 0,
                      true,
                      {
                        fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
                        lineNumber: 122,
                        columnNumber: 11,
                      },
                      this,
                    ),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                      "p",
                      { className: "text-black text-opacity-70", children: model.description },
                      void 0,
                      false,
                      {
                        fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
                        lineNumber: 130,
                        columnNumber: 11,
                      },
                      this,
                    ),
                  ],
                },
                void 0,
                true,
                {
                  fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
                  lineNumber: 121,
                  columnNumber: 9,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                "div",
                {
                  className: "flex flex-row space-x-4",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                      Button,
                      {
                        variant: "secondary",
                        onClick: () => {
                          modelDialogState.setIsOpenAndSectionAndModel(
                            true,
                            model.section_id,
                            actions_constants_default.EDIT_MODEL,
                            model,
                          );
                        },
                        children: "Modifica",
                      },
                      void 0,
                      false,
                      {
                        fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
                        lineNumber: 133,
                        columnNumber: 11,
                      },
                      this,
                    ),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                      Button,
                      {
                        variant: "primary",
                        onClick: () => {
                          editorState.selectFieldType.setIsOpen(true);
                          editorState.fieldEditor.setAction(actions_constants_default.ADD_FIELD);
                        },
                        children: "Aggiungi un campo",
                      },
                      void 0,
                      false,
                      {
                        fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
                        lineNumber: 138,
                        columnNumber: 11,
                      },
                      this,
                    ),
                  ],
                },
                void 0,
                true,
                {
                  fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
                  lineNumber: 132,
                  columnNumber: 9,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
            lineNumber: 120,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
          "div",
          {
            className: "w-full h-full px-8 py-6 space-y-2",
            children: model.fields
              ?.sort((fieldA, fieldB) => fieldA.id - fieldB.id)
              .map((field) =>
                /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                  Field,
                  {
                    id: field.id,
                    logicalName: field.logical_name,
                    physicalName: field.physical_name,
                    description: field.description,
                    type: field.type,
                    field,
                  },
                  field.id,
                  false,
                  {
                    fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
                    lineNumber: 147,
                    columnNumber: 100,
                  },
                  this,
                ),
              ),
          },
          void 0,
          false,
          {
            fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
            lineNumber: 146,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
          Dialog,
          {
            dialogState: editorState.selectFieldType,
            title: "Seleziona il tipo del campo",
            children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                "div",
                {
                  className: "space-y-6",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                      "input",
                      { type: "hidden", name: "action", value: actions_constants_default.SELECT_FIELD_TYPE },
                      void 0,
                      false,
                      {
                        fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
                        lineNumber: 152,
                        columnNumber: 11,
                      },
                      this,
                    ),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                      "div",
                      {
                        className: "grid w-full grid-cols-2 gap-4",
                        children: getAllFieldTypes({
                          size: 32,
                        }).map((fieldType) =>
                          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                            FieldType,
                            {
                              id: fieldType.id,
                              selected: editorState.selectFieldType.selected,
                              onClick: editorState.selectFieldType.setSelected,
                            },
                            fieldType.id,
                            false,
                            {
                              fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
                              lineNumber: 157,
                              columnNumber: 31,
                            },
                            this,
                          ),
                        ),
                      },
                      void 0,
                      false,
                      {
                        fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
                        lineNumber: 154,
                        columnNumber: 11,
                      },
                      this,
                    ),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                      "div",
                      {
                        className: "flex flex-row justify-end space-x-4",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                            "div",
                            {
                              children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                                Button,
                                {
                                  variant: "secondary",
                                  type: "button",
                                  onClick: () => {
                                    editorState.selectFieldType.setIsOpen(false);
                                    editorState.selectFieldType.setSelected(0);
                                  },
                                  children: "Annulla",
                                },
                                void 0,
                                false,
                                {
                                  fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
                                  lineNumber: 162,
                                  columnNumber: 15,
                                },
                                this,
                              ),
                            },
                            void 0,
                            false,
                            {
                              fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
                              lineNumber: 161,
                              columnNumber: 13,
                            },
                            this,
                          ),
                          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                            "div",
                            {
                              children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                                Button,
                                {
                                  type: "button",
                                  onClick: () => {
                                    editorState.fieldEditor.setIsOpen(true);
                                  },
                                  children: "Avanti",
                                },
                                void 0,
                                false,
                                {
                                  fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
                                  lineNumber: 171,
                                  columnNumber: 15,
                                },
                                this,
                              ),
                            },
                            void 0,
                            false,
                            {
                              fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
                              lineNumber: 170,
                              columnNumber: 13,
                            },
                            this,
                          ),
                        ],
                      },
                      void 0,
                      true,
                      {
                        fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
                        lineNumber: 160,
                        columnNumber: 11,
                      },
                      this,
                    ),
                  ],
                },
                void 0,
                true,
                {
                  fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
                  lineNumber: 151,
                  columnNumber: 9,
                },
                this,
              ),
              editorState.selectFieldType.isOpen &&
                /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                  FieldDialog,
                  { currentModel: model, models, type: "models" },
                  void 0,
                  false,
                  {
                    fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
                    lineNumber: 180,
                    columnNumber: 48,
                  },
                  this,
                ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
            lineNumber: 150,
            columnNumber: 7,
          },
          this,
        ),
        !editorState.selectFieldType.isOpen &&
          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
            FieldDialog,
            { currentModel: model, models, type: "models" },
            void 0,
            false,
            {
              fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
              lineNumber: 183,
              columnNumber: 47,
            },
            this,
          ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/routes/_projects.$projectSlug.models.editor.$slug.tsx",
      lineNumber: 119,
      columnNumber: 10,
    },
    this,
  );
}
_s2(Model, "TCBq/rbdDBSsHY+5uHn9JecUk5I=", false, () => [useLoaderData, models_store_default, editor_store_default]);
_c2 = Model;
let _c2;
$RefreshReg$(_c2, "Model");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export { Model as default };
//# sourceMappingURL=/build/routes/_projects.$projectSlug.models.editor.$slug-WVJ4FDAD.js.map
