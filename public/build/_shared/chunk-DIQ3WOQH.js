import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { models_store_default } from "/build/_shared/chunk-3OA7EPJI.js";
import { require_react } from "/build/_shared/chunk-BOXFZXVX.js";
import { TextArea } from "/build/_shared/chunk-E4GXXL6C.js";
import { generateRandomSmallHash, require_slugify } from "/build/_shared/chunk-EBXPWJPY.js";
import { HiArrowPath, HiOutlineTrash, HiPlus } from "/build/_shared/chunk-HNJHG76H.js";
import { Button, actions_constants_default } from "/build/_shared/chunk-JVB3PO4V.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import { editor_store_default } from "/build/_shared/chunk-TDETTBEG.js";
import { project_store_default } from "/build/_shared/chunk-TXTFUIFL.js";
import { inputMessage_default } from "/build/_shared/chunk-UPT2TWCH.js";
import { Dialog } from "/build/_shared/chunk-WBSKMFFV.js";
import { NavLink, useFetcher, useLocation } from "/build/_shared/chunk-WQXRAIMQ.js";
import { Input } from "/build/_shared/chunk-X22ZLMVK.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";

// app/components/projects/dialogs/model-page.dialog.tsx
const import_react2 = __toESM(require_react(), 1);
const import_slugify = __toESM(require_slugify(), 1);
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/projects/dialogs/model-page.dialog.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/projects/dialogs/model-page.dialog.tsx",
  );
  import.meta.hot.lastModified = "1709204364035.9111";
}
function ModelPageDialog({ sections, modelId }) {
  let _a;
  let _b;
  _s();
  const fetcher = useFetcher();
  const models = models_store_default((state) => state.models);
  const { modelDialogState } = editor_store_default((state) => state);
  const [values, setValues] = (0, import_react2.useState)({
    logical_name: "",
    physical_name: "",
    description: "",
    section_id: modelDialogState.section,
  });
  const [currentModel, setCurrentModel] = (0, import_react2.useState)(void 0);
  (0, import_react2.useEffect)(() => {
    let _a2;
    let _b2;
    let _c7;
    setValues({
      logical_name: ((_a2 = modelDialogState.model) == null ? void 0 : _a2.logical_name) || "",
      physical_name: ((_b2 = modelDialogState.model) == null ? void 0 : _b2.physical_name) || "",
      description: ((_c7 = modelDialogState.model) == null ? void 0 : _c7.description) || "",
      section_id: modelDialogState.section,
    });
  }, [modelDialogState.model]);
  const [errors, setErrors] = (0, import_react2.useState)({
    logicalName: "",
    description: "",
    generic: "",
  });
  const [formState, setFormState] = (0, import_react2.useState)({
    [actions_constants_default.ADD_MODEL]: {
      isLoading: false,
    },
    [actions_constants_default.EDIT_MODEL]: {
      isLoading: false,
    },
    [actions_constants_default.DELETE_MODEL]: {
      isLoading: false,
    },
  });
  (0, import_react2.useEffect)(() => {
    if (modelDialogState.action === actions_constants_default.ADD_MODEL) {
      setValues({
        ...values,
        physical_name: (0, import_slugify.default)(values.logical_name.toLowerCase(), "_"),
      });
    }
  }, [values.logical_name]);
  (0, import_react2.useEffect)(() => {
    setErrors({
      logicalName: "",
      description: "",
      generic: "",
    });
  }, [values]);
  (0, import_react2.useEffect)(() => {
    setCurrentModel(models.find((model) => model.id === modelId));
  }, [modelId, models]);
  (0, import_react2.useEffect)(() => {
    if (currentModel && !fetcher.data) {
      setValues((currentState) => ({
        ...currentState,
        logical_name: currentModel.logical_name,
        physical_name: currentModel.physical_name,
        description: currentModel.description,
      }));
    }
  }, [currentModel]);
  (0, import_react2.useEffect)(() => {
    setErrors({
      logicalName: "",
      description: "",
      generic: "",
    });
    if (fetcher.state === "submitting" || fetcher.state === "loading") {
      setFormState((currentState) => {
        let _a2;
        return {
          ...currentState,
          [(_a2 = fetcher.formData) == null ? void 0 : _a2.get("action")]: {
            isLoading: true,
          },
        };
      });
    } else {
      setFormState(() => ({
        [actions_constants_default.ADD_MODEL]: {
          isLoading: false,
        },
        [actions_constants_default.EDIT_MODEL]: {
          isLoading: false,
        },
        [actions_constants_default.DELETE_MODEL]: {
          isLoading: false,
        },
      }));
    }
    if (fetcher.data && fetcher.state === "idle") {
      const data = fetcher.data;
      console.log(data);
      if (data.success) {
        modelDialogState.setIsOpenAndSectionAndModel(false, void 0, void 0, void 0);
        setValues({
          logical_name: "",
          physical_name: "",
          description: "",
          section_id: modelDialogState.section,
        });
        setErrors({
          logicalName: "",
          description: "",
          generic: "",
        });
      } else {
        setErrors({
          ...errors,
          ...data.data,
        });
      }
    }
  }, [fetcher]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    Dialog,
    {
      title: _getTitle(modelDialogState.action),
      dialogState: modelDialogState,
      onClose: () => {
        modelDialogState.setIsOpenAndSection(false, void 0, void 0);
        setValues({
          logical_name: "",
          physical_name: "",
          description: "",
          section_id: modelDialogState.section,
        });
        setErrors({
          logicalName: "",
          description: "",
          generic: "",
        });
      },
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
        fetcher.Form,
        {
          method: "POST",
          className: "mt-6",
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "div",
              {
                className: "space-y-4",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "div",
                    {
                      className: "flex flex-col space-y-2",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                          "div",
                          {
                            className: "flex flex-row space-x-4",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                "div",
                                {
                                  className: "w-60",
                                  children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                    Input,
                                    {
                                      name: "logical_name",
                                      type: "text",
                                      label: "Nome",
                                      placeholder: "Articoli",
                                      value: values.logical_name,
                                      setValue: (value) =>
                                        setValues({
                                          ...values,
                                          logical_name: value,
                                        }),
                                    },
                                    void 0,
                                    false,
                                    {
                                      fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                                      lineNumber: 177,
                                      columnNumber: 17,
                                    },
                                    this,
                                  ),
                                },
                                void 0,
                                false,
                                {
                                  fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                                  lineNumber: 176,
                                  columnNumber: 15,
                                },
                                this,
                              ),
                              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                "div",
                                {
                                  className: "w-60",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                      Input,
                                      {
                                        name: "physical_name_generator",
                                        type: "text",
                                        label: "Identificatore",
                                        placeholder: "@articoli",
                                        disabled: true,
                                        value: values.physical_name,
                                        setValue: (value) =>
                                          setValues({
                                            ...values,
                                            physical_name: value,
                                          }),
                                        action:
                                          modelDialogState.action === actions_constants_default.ADD_MODEL
                                            ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                                HiArrowPath,
                                                {
                                                  size: 14,
                                                  className: "cursor-pointer",
                                                  onClick: () => {
                                                    if (values.logical_name === "") return;
                                                    setValues({
                                                      ...values,
                                                      physical_name: (0, import_slugify.default)(
                                                        `${values.logical_name.toLowerCase()}_${generateRandomSmallHash()}`,
                                                        "_",
                                                      ),
                                                    });
                                                  },
                                                },
                                                void 0,
                                                false,
                                                {
                                                  fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                                                  lineNumber: 187,
                                                  columnNumber: 75,
                                                },
                                                this,
                                              )
                                            : void 0,
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                                        lineNumber: 184,
                                        columnNumber: 17,
                                      },
                                      this,
                                    ),
                                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                      "input",
                                      { type: "hidden", name: "physical_name", value: values.physical_name },
                                      void 0,
                                      false,
                                      {
                                        fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                                        lineNumber: 195,
                                        columnNumber: 17,
                                      },
                                      this,
                                    ),
                                  ],
                                },
                                void 0,
                                true,
                                {
                                  fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                                  lineNumber: 183,
                                  columnNumber: 15,
                                },
                                this,
                              ),
                            ],
                          },
                          void 0,
                          true,
                          {
                            fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                            lineNumber: 175,
                            columnNumber: 13,
                          },
                          this,
                        ),
                        errors.logicalName &&
                          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                            "div",
                            {
                              children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                inputMessage_default,
                                { error: errors.logicalName, type: "error" },
                                void 0,
                                false,
                                {
                                  fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                                  lineNumber: 200,
                                  columnNumber: 17,
                                },
                                this,
                              ),
                            },
                            void 0,
                            false,
                            {
                              fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                              lineNumber: 199,
                              columnNumber: 36,
                            },
                            this,
                          ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                      lineNumber: 174,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "div",
                    {
                      className: "flex flex-col space-y-2",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                          TextArea,
                          {
                            name: "description",
                            label: "Descrizione",
                            placeholder: "Descrizione del campo",
                            value: values.description,
                            setValue: (value) =>
                              setValues({
                                ...values,
                                description: value,
                              }),
                          },
                          void 0,
                          false,
                          {
                            fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                            lineNumber: 205,
                            columnNumber: 13,
                          },
                          this,
                        ),
                        errors.description &&
                          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                            "div",
                            {
                              children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                inputMessage_default,
                                { error: errors.description, type: "error" },
                                void 0,
                                false,
                                {
                                  fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                                  lineNumber: 210,
                                  columnNumber: 17,
                                },
                                this,
                              ),
                            },
                            void 0,
                            false,
                            {
                              fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                              lineNumber: 209,
                              columnNumber: 36,
                            },
                            this,
                          ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                      lineNumber: 204,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    Input,
                    {
                      disabled: true,
                      name: "_section",
                      type: "text",
                      label: "Sezione",
                      value:
                        ((_a = sections.find((current) => current.id === modelDialogState.section)) == null
                          ? void 0
                          : _a.logical_name) || "",
                      setValue: () => {},
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                      lineNumber: 214,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "input",
                    { type: "hidden", name: "section", value: modelDialogState.section },
                    void 0,
                    false,
                    {
                      fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                      lineNumber: 215,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                lineNumber: 173,
                columnNumber: 9,
              },
              this,
            ),
            errors.generic &&
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                "div",
                {
                  className: "mt-2",
                  children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    inputMessage_default,
                    { error: errors.generic, type: "error" },
                    void 0,
                    false,
                    {
                      fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                      lineNumber: 219,
                      columnNumber: 13,
                    },
                    this,
                  ),
                },
                void 0,
                false,
                {
                  fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                  lineNumber: 218,
                  columnNumber: 28,
                },
                this,
              ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "div",
              {
                className: "flex flex-row justify-end w-full mt-6 space-x-4",
                children: [
                  modelDialogState.action === actions_constants_default.EDIT_MODEL &&
                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                      import_jsx_dev_runtime.Fragment,
                      {
                        children: [
                          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                            "input",
                            {
                              type: "hidden",
                              name: "model",
                              value: (_b = modelDialogState.model) == null ? void 0 : _b.physical_name,
                            },
                            void 0,
                            false,
                            {
                              fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                              lineNumber: 224,
                              columnNumber: 15,
                            },
                            this,
                          ),
                          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                            Button,
                            {
                              type: "submit",
                              loading: formState.delete_model.isLoading,
                              variant: "error",
                              name: "action",
                              value: actions_constants_default.DELETE_MODEL,
                              children: "Elimina",
                            },
                            void 0,
                            false,
                            {
                              fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                              lineNumber: 225,
                              columnNumber: 15,
                            },
                            this,
                          ),
                        ],
                      },
                      void 0,
                      true,
                      {
                        fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                        lineNumber: 223,
                        columnNumber: 62,
                      },
                      this,
                    ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    Button,
                    {
                      type: "button",
                      variant: "secondary",
                      onClick: () => modelDialogState.setIsOpenAndSection(false, void 0, void 0),
                      children: "Annulla",
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                      lineNumber: 230,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    Button,
                    {
                      type: "submit",
                      loading: formState.add_model.isLoading || formState.edit_model.isLoading,
                      name: "action",
                      value: modelDialogState.action,
                      children:
                        modelDialogState.action === actions_constants_default.ADD_MODEL ||
                        modelDialogState.action === actions_constants_default.ADD_PAGE
                          ? "Aggiungi"
                          : "Salva",
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                      lineNumber: 234,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
                lineNumber: 222,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
          lineNumber: 172,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/projects/dialogs/model-page.dialog.tsx",
      lineNumber: 158,
      columnNumber: 10,
    },
    this,
  );
}
_s(ModelPageDialog, "6GecDbte8MooaSoygVxfIsbT2x4=", false, () => [
  useFetcher,
  models_store_default,
  editor_store_default,
]);
_c = ModelPageDialog;
const _getTitle = (action) => {
  switch (action) {
    case actions_constants_default.ADD_MODEL:
      return "Aggiungi un nuovo modello";
    case actions_constants_default.EDIT_MODEL:
      return "Modifica un modello";
    case actions_constants_default.ADD_PAGE:
      return "Aggiungi una nuova pagina";
    case actions_constants_default.EDIT_PAGE:
      return "Modifica una pagina";
    default:
      return "Azione non riconosciuta";
  }
};
let _c;
$RefreshReg$(_c, "ModelPageDialog");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/models/editor/chip/chipButton.tsx
const import_jsx_dev_runtime2 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/models/editor/chip/chipButton.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/models/editor/chip/chipButton.tsx",
  );
  import.meta.hot.lastModified = "1690446427972.255";
}
function EditorChipButton({ to, text, active = false }) {
  return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
    NavLink,
    {
      to,
      className: ({ isActive }) =>
        `w-full flex items-center justify-center px-10 p-1 rounded cursor-pointer transition-all ${
          isActive ? "bg-white" : "hover:bg-black hover:bg-opacity-5"
        }`,
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
        "p",
        { className: `text-sm ${active && "font-medium"}`, children: text },
        void 0,
        false,
        {
          fileName: "app/components/models/editor/chip/chipButton.tsx",
          lineNumber: 30,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/models/editor/chip/chipButton.tsx",
      lineNumber: 27,
      columnNumber: 10,
    },
    this,
  );
}
_c2 = EditorChipButton;
let _c2;
$RefreshReg$(_c2, "EditorChipButton");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/models/editor/chip/chip.tsx
const import_react5 = __toESM(require_react(), 1);
const import_jsx_dev_runtime3 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/models/editor/chip/chip.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s2 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/models/editor/chip/chip.tsx",
  );
  import.meta.hot.lastModified = "1701190307483.0405";
}
function EditorChip({ type }) {
  _s2();
  const location = useLocation();
  const activeProject = project_store_default((state) => state.activeProject);
  const [slug, setSlug] = (0, import_react5.useState)();
  (0, import_react5.useEffect)(() => {
    setSlug(location.pathname.split("/")[5]);
  }, [location.pathname]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
    "div",
    {
      className: "grid grid-cols-2 gap-x-1 w-full p-1 rounded bg-gray-94",
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
          EditorChipButton,
          {
            to: `/${activeProject == null ? void 0 : activeProject.physicalName}/${type}/content${
              slug ? `/${slug}` : ""
            }`,
            text: "Content",
            active: false,
          },
          void 0,
          false,
          {
            fileName: "app/components/models/editor/chip/chip.tsx",
            lineNumber: 37,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
          EditorChipButton,
          {
            to: `/${activeProject == null ? void 0 : activeProject.physicalName}/${type}/editor${
              slug ? `/${slug}` : ""
            }`,
            text: "Editor",
            active: true,
          },
          void 0,
          false,
          {
            fileName: "app/components/models/editor/chip/chip.tsx",
            lineNumber: 39,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/components/models/editor/chip/chip.tsx",
      lineNumber: 36,
      columnNumber: 10,
    },
    this,
  );
}
_s2(EditorChip, "bm3rU5G4KwFpYjv74i2DLqVl1O4=", false, () => [useLocation, project_store_default]);
_c3 = EditorChip;
let _c3;
$RefreshReg$(_c3, "EditorChip");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/models/editor/section/model.tsx
const import_jsx_dev_runtime4 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/models/editor/section/model.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/models/editor/section/model.tsx",
  );
  import.meta.hot.lastModified = "1680696239896.641";
}
function SectionModel({ label, slug }) {
  return /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
    NavLink,
    {
      to: slug,
      children: ({ isActive }) =>
        /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
          "div",
          {
            className: `text-sm px-4 py-2 rounded transition-colors cursor-pointer w-full ${
              isActive ? "bg-gray-94" : "hover:bg-gray-94 hover:bg-opacity-50"
            }`,
            children: label,
          },
          void 0,
          false,
          {
            fileName: "app/components/models/editor/section/model.tsx",
            lineNumber: 29,
            columnNumber: 11,
          },
          this,
        ),
    },
    void 0,
    false,
    {
      fileName: "app/components/models/editor/section/model.tsx",
      lineNumber: 26,
      columnNumber: 10,
    },
    this,
  );
}
_c4 = SectionModel;
let _c4;
$RefreshReg$(_c4, "SectionModel");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/models/editor/section/section.tsx
const import_jsx_dev_runtime5 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/models/editor/section/section.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s3 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/models/editor/section/section.tsx",
  );
  import.meta.hot.lastModified = "1709204364033.888";
}
function EditorSection({ label, section, models, type, isContent = false }) {
  _s3();
  const location = useLocation();
  const { deleteSectionDialogState, modelDialogState } = editor_store_default((state) => state);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(
    "div",
    {
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(
          "div",
          {
            className: "flex flex-row items-center justify-between",
            children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(
                "h4",
                { className: "font-medium", children: label },
                void 0,
                false,
                {
                  fileName: "app/components/models/editor/section/section.tsx",
                  lineNumber: 42,
                  columnNumber: 9,
                },
                this,
              ),
              !isContent &&
                /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(
                  "div",
                  {
                    className: "flex flex-row items-center space-x-2",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(
                        HiOutlineTrash,
                        {
                          size: 18,
                          className: "cursor-pointer",
                          onClick: () => deleteSectionDialogState.setOpenAndId(true, section),
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/components/models/editor/section/section.tsx",
                          lineNumber: 44,
                          columnNumber: 13,
                        },
                        this,
                      ),
                      /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(
                        HiPlus,
                        {
                          size: 18,
                          className: "cursor-pointer",
                          onClick: () =>
                            modelDialogState.setIsOpenAndSection(true, section, actions_constants_default.ADD_MODEL),
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/components/models/editor/section/section.tsx",
                          lineNumber: 46,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    ],
                  },
                  void 0,
                  true,
                  {
                    fileName: "app/components/models/editor/section/section.tsx",
                    lineNumber: 43,
                    columnNumber: 24,
                  },
                  this,
                ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/components/models/editor/section/section.tsx",
            lineNumber: 41,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(
          "div",
          { className: "h-3" },
          void 0,
          false,
          {
            fileName: "app/components/models/editor/section/section.tsx",
            lineNumber: 49,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(
          "div",
          {
            className: "flex flex-col space-y-2",
            children: models?.map(({ id, logical_name, physical_name }) =>
              /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(
                SectionModel,
                { label: logical_name, slug: _getSlug(type, location.pathname, physical_name) },
                id,
                false,
                {
                  fileName: "app/components/models/editor/section/section.tsx",
                  lineNumber: 55,
                  columnNumber: 13,
                },
                this,
              ),
            ),
          },
          void 0,
          false,
          {
            fileName: "app/components/models/editor/section/section.tsx",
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
      fileName: "app/components/models/editor/section/section.tsx",
      lineNumber: 40,
      columnNumber: 10,
    },
    this,
  );
}
_s3(EditorSection, "kZYnJiITaAIphPeiljohYs4mNHs=", false, () => [useLocation, editor_store_default]);
_c5 = EditorSection;
const _getSlug = (type, pathname, physicalName) => {
  const splittedPathname = pathname.split("/");
  if (type === "models") {
    return `${splittedPathname[0]}/${splittedPathname[1]}/${splittedPathname[2]}/${splittedPathname[3]}/${physicalName}`;
  }
  return `${splittedPathname[0]}/${splittedPathname[1]}/${splittedPathname[2]}/${physicalName}`;
};
let _c5;
$RefreshReg$(_c5, "EditorSection");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/models/sidebar.tsx
const import_jsx_dev_runtime6 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/models/sidebar.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s4 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/models/sidebar.tsx",
  );
  import.meta.hot.lastModified = "1707482591340.9534";
}
function ModelsSidebar({ title, sections, type, isContent = false }) {
  _s4();
  const { sectionDialogState } = editor_store_default((state) => state);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
    "div",
    {
      className: "h-full px-4 border-r pt-7 border-r-gray-94 w-96",
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
          "h3",
          { className: "font-semibold leading-none text-black", children: title },
          void 0,
          false,
          {
            fileName: "app/components/models/sidebar.tsx",
            lineNumber: 36,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
          "div",
          { className: "h-3" },
          void 0,
          false,
          {
            fileName: "app/components/models/sidebar.tsx",
            lineNumber: 37,
            columnNumber: 7,
          },
          this,
        ),
        type === "models" &&
          /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
            EditorChip,
            { type },
            void 0,
            false,
            {
              fileName: "app/components/models/sidebar.tsx",
              lineNumber: 38,
              columnNumber: 29,
            },
            this,
          ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
          "div",
          { className: "h-6" },
          void 0,
          false,
          {
            fileName: "app/components/models/sidebar.tsx",
            lineNumber: 39,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
          "div",
          {
            className: "flex flex-col w-full",
            children: [
              sections
                .filter((section) => section.section_for === type.slice(0, -1))
                .map(({ id, logical_name, content }) =>
                  /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
                    "div",
                    {
                      children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
                          EditorSection,
                          { section: id, label: logical_name, models: content, type, isContent },
                          void 0,
                          false,
                          {
                            fileName: "app/components/models/sidebar.tsx",
                            lineNumber: 46,
                            columnNumber: 15,
                          },
                          this,
                        ),
                        /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
                          "div",
                          { className: "w-full h-px my-6 bg-gray-94" },
                          void 0,
                          false,
                          {
                            fileName: "app/components/models/sidebar.tsx",
                            lineNumber: 47,
                            columnNumber: 15,
                          },
                          this,
                        ),
                      ],
                    },
                    id,
                    true,
                    {
                      fileName: "app/components/models/sidebar.tsx",
                      lineNumber: 45,
                      columnNumber: 13,
                    },
                    this,
                  ),
                ),
              !isContent &&
                /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(
                  "button",
                  {
                    onClick: () => sectionDialogState.setOpenAndType(true, type),
                    className:
                      "py-1 text-center transition-colors bg-white border rounded border-gray-94 hover:bg-gray-94 hover:bg-opacity-50",
                    children: "Crea sezione",
                  },
                  void 0,
                  false,
                  {
                    fileName: "app/components/models/sidebar.tsx",
                    lineNumber: 49,
                    columnNumber: 24,
                  },
                  this,
                ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/components/models/sidebar.tsx",
            lineNumber: 40,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/components/models/sidebar.tsx",
      lineNumber: 35,
      columnNumber: 10,
    },
    this,
  );
}
_s4(ModelsSidebar, "tBTALZBsdEvzGo5djPr0QW5LiMY=", false, () => [editor_store_default]);
_c6 = ModelsSidebar;
let _c6;
$RefreshReg$(_c6, "ModelsSidebar");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

export { ModelPageDialog, ModelsSidebar };
//# sourceMappingURL=/build/_shared/chunk-DIQ3WOQH.js.map
