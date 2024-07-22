import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import "/build/_shared/chunk-7OF3XVYL.js";
import "/build/_shared/chunk-73VVEJMQ.js";
import { require_react } from "/build/_shared/chunk-BOXFZXVX.js";
import { generateRandomSmallHash, require_slugify } from "/build/_shared/chunk-EBXPWJPY.js";
import { require_node } from "/build/_shared/chunk-G7CHZRZX.js";
import "/build/_shared/chunk-GIAAE3CH.js";
import {
  HiArrowPath,
  HiCog6Tooth,
  HiOutlineCog6Tooth,
  HiOutlinePhoto,
  HiOutlineRectangleStack,
  HiOutlineSquares2X2,
  HiPhoto,
  HiRectangleStack,
  HiSquares2X2,
} from "/build/_shared/chunk-HNJHG76H.js";
import { Button, actions_constants_default } from "/build/_shared/chunk-JVB3PO4V.js";
import "/build/_shared/chunk-LLYFTH6F.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import { editor_store_default } from "/build/_shared/chunk-TDETTBEG.js";
import { project_store_default } from "/build/_shared/chunk-TXTFUIFL.js";
import { inputMessage_default } from "/build/_shared/chunk-UPT2TWCH.js";
import "/build/_shared/chunk-UWV35TSL.js";
import { require_session } from "/build/_shared/chunk-V22J52NZ.js";
import { Dialog } from "/build/_shared/chunk-WBSKMFFV.js";
import { media_store_default } from "/build/_shared/chunk-WN5UNEBM.js";
import { NavLink, Outlet, useFetcher, useLoaderData } from "/build/_shared/chunk-WQXRAIMQ.js";
import { Input } from "/build/_shared/chunk-X22ZLMVK.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";
import "/build/_shared/chunk-YWNQ6CTK.js";

// app/routes/_projects.$projectSlug.tsx
const import_node = __toESM(require_node(), 1);
const import_session = __toESM(require_session(), 1);

// app/components/layout/sidebar/actionIcon.tsx
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/layout/sidebar/actionIcon.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/layout/sidebar/actionIcon.tsx",
  );
  import.meta.hot.lastModified = "1687176771502.5605";
}
function ActionIcon({ to, defaultIcon, activeIcon, size = 24 }) {
  const PassedDefaultIcon = defaultIcon;
  const PassedActiveIcon = activeIcon;
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    NavLink,
    {
      to,
      className: ({ isActive }) =>
        `hover:text-black hover:bg-neutral-100 flex justify-center items-center ${
          isActive ? "text-black bg-neutral-100" : "text-neutral-500"
        }`,
      children: ({ isActive }) =>
        isActive
          ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              PassedActiveIcon,
              { size },
              void 0,
              false,
              {
                fileName: "app/components/layout/sidebar/actionIcon.tsx",
                lineNumber: 37,
                columnNumber: 22,
              },
              this,
            )
          : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              PassedDefaultIcon,
              { size },
              void 0,
              false,
              {
                fileName: "app/components/layout/sidebar/actionIcon.tsx",
                lineNumber: 37,
                columnNumber: 57,
              },
              this,
            ),
    },
    void 0,
    false,
    {
      fileName: "app/components/layout/sidebar/actionIcon.tsx",
      lineNumber: 30,
      columnNumber: 10,
    },
    this,
  );
}
_c = ActionIcon;
let _c;
$RefreshReg$(_c, "ActionIcon");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/layout/sidebar/sidebar.tsx
const import_jsx_dev_runtime2 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/layout/sidebar/sidebar.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/layout/sidebar/sidebar.tsx",
  );
  import.meta.hot.lastModified = "1709204364030.57";
}
function Sidebar({ project }) {
  return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
    "div",
    {
      className: "inline-block h-full border-r border-gray-94",
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
        "div",
        {
          className: "flex flex-col justify-between h-full px-6 py-6",
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              "div",
              {
                className: "flex flex-col space-y-10",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                    ActionIcon,
                    {
                      to: `/${project.physicalName}/models`,
                      defaultIcon: HiOutlineSquares2X2,
                      activeIcon: HiSquares2X2,
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/layout/sidebar/sidebar.tsx",
                      lineNumber: 29,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                    ActionIcon,
                    {
                      to: `/${project.physicalName}/pages`,
                      defaultIcon: HiOutlineRectangleStack,
                      activeIcon: HiRectangleStack,
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/layout/sidebar/sidebar.tsx",
                      lineNumber: 30,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                    ActionIcon,
                    {
                      to: `/${project.physicalName}/media`,
                      defaultIcon: HiOutlinePhoto,
                      activeIcon: HiPhoto,
                      size: 22,
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/layout/sidebar/sidebar.tsx",
                      lineNumber: 31,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/layout/sidebar/sidebar.tsx",
                lineNumber: 28,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              "div",
              {
                className: "flex flex-col",
                children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                  ActionIcon,
                  { to: `/${project.physicalName}/settings`, defaultIcon: HiOutlineCog6Tooth, activeIcon: HiCog6Tooth },
                  void 0,
                  false,
                  {
                    fileName: "app/components/layout/sidebar/sidebar.tsx",
                    lineNumber: 34,
                    columnNumber: 11,
                  },
                  this,
                ),
              },
              void 0,
              false,
              {
                fileName: "app/components/layout/sidebar/sidebar.tsx",
                lineNumber: 33,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/layout/sidebar/sidebar.tsx",
          lineNumber: 27,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/layout/sidebar/sidebar.tsx",
      lineNumber: 26,
      columnNumber: 10,
    },
    this,
  );
}
_c2 = Sidebar;
let _c2;
$RefreshReg$(_c2, "Sidebar");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/layout/index.ts
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/layout/index.ts",
  );
  import.meta.hot.lastModified = "1709158991118.5376";
}

// app/routes/_projects.$projectSlug.tsx
const import_react7 = __toESM(require_react(), 1);

// app/components/models/editor/dialogs/section.dialog.tsx
const import_react3 = __toESM(require_react(), 1);
const import_slugify = __toESM(require_slugify(), 1);
const import_jsx_dev_runtime3 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/models/editor/dialogs/section.dialog.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/models/editor/dialogs/section.dialog.tsx",
  );
  import.meta.hot.lastModified = "1709204364033.3218";
}
function SectionDialog() {
  _s();
  const fetcher = useFetcher();
  const { sectionDialogState } = editor_store_default((state) => state);
  const [errors, setErrors] = (0, import_react3.useState)();
  const [values, setValues] = (0, import_react3.useState)({
    logical_name: "",
    physical_name: "",
  });
  (0, import_react3.useEffect)(() => {
    setValues({
      ...values,
      physical_name: (0, import_slugify.default)(values.logical_name.toLowerCase(), "_"),
    });
    setErrors(void 0);
  }, [values.logical_name]);
  (0, import_react3.useEffect)(() => {
    if (fetcher?.data && fetcher.state === "idle") {
      const response = fetcher.data;
      if (response.success) {
        sectionDialogState.setOpenAndType(false, "");
      } else {
        setErrors({
          ...response.data,
        });
      }
    }
  }, [fetcher]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
    Dialog,
    {
      title: "Aggiungi una nuova sezione",
      dialogState: sectionDialogState,
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
        fetcher.Form,
        {
          method: "POST",
          className: "space-y-6",
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              "div",
              {
                className: "flex flex-col space-y-2 mt-4",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    "div",
                    {
                      className: "flex flex-row space-x-4",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                          "div",
                          {
                            className: "w-60",
                            children: /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                              Input,
                              {
                                name: "logical_name",
                                type: "text",
                                label: "Nome",
                                placeholder: "Blog",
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
                                fileName: "app/components/models/editor/dialogs/section.dialog.tsx",
                                lineNumber: 69,
                                columnNumber: 15,
                              },
                              this,
                            ),
                          },
                          void 0,
                          false,
                          {
                            fileName: "app/components/models/editor/dialogs/section.dialog.tsx",
                            lineNumber: 68,
                            columnNumber: 13,
                          },
                          this,
                        ),
                        /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                          "div",
                          {
                            className: "w-60",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                                Input,
                                {
                                  name: "physical_name_generator",
                                  type: "text",
                                  label: "Identificatore",
                                  placeholder: "@blog",
                                  disabled: true,
                                  value: values.physical_name,
                                  setValue: (value) =>
                                    setValues({
                                      ...values,
                                      physical_name: value,
                                    }),
                                  action: /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                                    HiArrowPath,
                                    {
                                      size: 14,
                                      className: "cursor-pointer text-black",
                                      onClick: () => {
                                        if (values.logical_name === "") return;
                                        if (errors) setErrors(void 0);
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
                                      fileName: "app/components/models/editor/dialogs/section.dialog.tsx",
                                      lineNumber: 78,
                                      columnNumber: 25,
                                    },
                                    this,
                                  ),
                                },
                                void 0,
                                false,
                                {
                                  fileName: "app/components/models/editor/dialogs/section.dialog.tsx",
                                  lineNumber: 75,
                                  columnNumber: 15,
                                },
                                this,
                              ),
                              /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                                "input",
                                { type: "hidden", name: "section_for", value: sectionDialogState.type },
                                void 0,
                                false,
                                {
                                  fileName: "app/components/models/editor/dialogs/section.dialog.tsx",
                                  lineNumber: 87,
                                  columnNumber: 15,
                                },
                                this,
                              ),
                              /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                                "input",
                                { type: "hidden", name: "physical_name", value: values.physical_name },
                                void 0,
                                false,
                                {
                                  fileName: "app/components/models/editor/dialogs/section.dialog.tsx",
                                  lineNumber: 89,
                                  columnNumber: 15,
                                },
                                this,
                              ),
                            ],
                          },
                          void 0,
                          true,
                          {
                            fileName: "app/components/models/editor/dialogs/section.dialog.tsx",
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
                      fileName: "app/components/models/editor/dialogs/section.dialog.tsx",
                      lineNumber: 67,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  (errors == null ? void 0 : errors.logicalName) &&
                    /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                      "div",
                      {
                        children: /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                          inputMessage_default,
                          { error: errors == null ? void 0 : errors.logicalName, type: "error" },
                          void 0,
                          false,
                          {
                            fileName: "app/components/models/editor/dialogs/section.dialog.tsx",
                            lineNumber: 94,
                            columnNumber: 15,
                          },
                          this,
                        ),
                      },
                      void 0,
                      false,
                      {
                        fileName: "app/components/models/editor/dialogs/section.dialog.tsx",
                        lineNumber: 93,
                        columnNumber: 35,
                      },
                      this,
                    ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/models/editor/dialogs/section.dialog.tsx",
                lineNumber: 66,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              "div",
              {
                className: "flex flex-row justify-end space-x-4",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    "div",
                    {
                      children: /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                        Button,
                        {
                          type: "button",
                          variant: "secondary",
                          onClick: () => sectionDialogState.setOpenAndType(false, ""),
                          children: "Annulla",
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/components/models/editor/dialogs/section.dialog.tsx",
                          lineNumber: 100,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/models/editor/dialogs/section.dialog.tsx",
                      lineNumber: 99,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    "div",
                    {
                      children: /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                        Button,
                        {
                          name: "action",
                          value: actions_constants_default.ADD_SECTION,
                          loading: fetcher.state === "loading" || fetcher.state === "submitting",
                          type: "submit",
                          children: "Salva",
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/components/models/editor/dialogs/section.dialog.tsx",
                          lineNumber: 105,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/models/editor/dialogs/section.dialog.tsx",
                      lineNumber: 104,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/models/editor/dialogs/section.dialog.tsx",
                lineNumber: 98,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/models/editor/dialogs/section.dialog.tsx",
          lineNumber: 65,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/models/editor/dialogs/section.dialog.tsx",
      lineNumber: 64,
      columnNumber: 10,
    },
    this,
  );
}
_s(SectionDialog, "oEM9QpZDo/55KU5zjP5/MziCGJY=", false, () => [useFetcher, editor_store_default]);
_c3 = SectionDialog;
let _c3;
$RefreshReg$(_c3, "SectionDialog");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/models/editor/dialogs/delete.section.dialog.tsx
const import_react5 = __toESM(require_react(), 1);
const import_jsx_dev_runtime4 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/models/editor/dialogs/delete.section.dialog.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s2 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/models/editor/dialogs/delete.section.dialog.tsx",
  );
  import.meta.hot.lastModified = "1707482591338.4985";
}
function DeleteSectionDialog() {
  _s2();
  const fetcher = useFetcher();
  const { deleteSectionDialogState } = editor_store_default((state) => state);
  const [errors, setErrors] = (0, import_react5.useState)(void 0);
  (0, import_react5.useEffect)(() => {
    if (fetcher?.data && fetcher.state === "idle") {
      const response = fetcher.data;
      if (response.success) {
        deleteSectionDialogState.setOpenAndId(false, void 0);
      } else {
        setErrors({
          ...response.data,
        });
      }
    }
  }, [fetcher]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
    Dialog,
    {
      title: "Conferma azione",
      dialogState: deleteSectionDialogState,
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
        fetcher.Form,
        {
          method: "POST",
          className: "space-y-4 w-96",
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
              "input",
              { type: "hidden", name: "id", value: deleteSectionDialogState.id },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/delete.section.dialog.tsx",
                lineNumber: 51,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
              "div",
              {
                children: /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                  "p",
                  {
                    children:
                      "Sei sicuro di voler eliminare questa sezione? Tutti i modelli all'interno verranno eliminati.",
                  },
                  void 0,
                  false,
                  {
                    fileName: "app/components/models/editor/dialogs/delete.section.dialog.tsx",
                    lineNumber: 54,
                    columnNumber: 11,
                  },
                  this,
                ),
              },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/delete.section.dialog.tsx",
                lineNumber: 53,
                columnNumber: 9,
              },
              this,
            ),
            errors &&
              /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                "div",
                {
                  children: /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                    inputMessage_default,
                    { error: errors.generic, type: "error" },
                    void 0,
                    false,
                    {
                      fileName: "app/components/models/editor/dialogs/delete.section.dialog.tsx",
                      lineNumber: 61,
                      columnNumber: 13,
                    },
                    this,
                  ),
                },
                void 0,
                false,
                {
                  fileName: "app/components/models/editor/dialogs/delete.section.dialog.tsx",
                  lineNumber: 60,
                  columnNumber: 20,
                },
                this,
              ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
              "div",
              {
                className: "flex flex-row justify-end space-x-4",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                    "div",
                    {
                      children: /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                        Button,
                        {
                          type: "button",
                          variant: "secondary",
                          onClick: () => {
                            deleteSectionDialogState.setOpenAndId(false, void 0);
                          },
                          children: "Annulla",
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/components/models/editor/dialogs/delete.section.dialog.tsx",
                          lineNumber: 66,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/models/editor/dialogs/delete.section.dialog.tsx",
                      lineNumber: 65,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                    "div",
                    {
                      children: /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                        Button,
                        {
                          variant: "error",
                          type: "submit",
                          name: "action",
                          value: actions_constants_default.DELETE_SECTION,
                          loading: fetcher.state === "loading" || fetcher.state === "submitting",
                          children: "Elimina",
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/components/models/editor/dialogs/delete.section.dialog.tsx",
                          lineNumber: 73,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/models/editor/dialogs/delete.section.dialog.tsx",
                      lineNumber: 72,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/models/editor/dialogs/delete.section.dialog.tsx",
                lineNumber: 64,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/models/editor/dialogs/delete.section.dialog.tsx",
          lineNumber: 50,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/models/editor/dialogs/delete.section.dialog.tsx",
      lineNumber: 49,
      columnNumber: 10,
    },
    this,
  );
}
_s2(DeleteSectionDialog, "NQ0sgPnWsJXIVmYJEOR7wol7t0Y=", false, () => [useFetcher, editor_store_default]);
_c4 = DeleteSectionDialog;
let _c4;
$RefreshReg$(_c4, "DeleteSectionDialog");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/routes/_projects.$projectSlug.tsx
const import_jsx_dev_runtime5 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/routes/_projects.$projectSlug.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s3 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/routes/_projects.$projectSlug.tsx",
  );
  import.meta.hot.lastModified = "1707482605116.7986";
}
const meta = ({ data }) => {
  let _a;
  return [
    {
      title: `${((_a = data == null ? void 0 : data.project) == null ? void 0 : _a.logicalName) || "Project"} | Chow`,
    },
  ];
};
function Project() {
  _s3();
  const { project, files } = useLoaderData();
  const addFilesToMediaState = media_store_default((state) => state.addFiles);
  const setActiveProject = project_store_default((state) => state.setActiveProject);
  (0, import_react7.useEffect)(() => {
    if (setActiveProject) {
      setActiveProject(project);
    }
  }, [project, setActiveProject]);
  (0, import_react7.useEffect)(() => {
    addFilesToMediaState(files);
  }, [files]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(
    "div",
    {
      className: "flex flex-row w-full h-full",
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(
          Sidebar,
          { project },
          void 0,
          false,
          {
            fileName: "app/routes/_projects.$projectSlug.tsx",
            lineNumber: 114,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(
          Outlet,
          {},
          void 0,
          false,
          {
            fileName: "app/routes/_projects.$projectSlug.tsx",
            lineNumber: 115,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(
          SectionDialog,
          {},
          void 0,
          false,
          {
            fileName: "app/routes/_projects.$projectSlug.tsx",
            lineNumber: 117,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(
          DeleteSectionDialog,
          {},
          void 0,
          false,
          {
            fileName: "app/routes/_projects.$projectSlug.tsx",
            lineNumber: 119,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/routes/_projects.$projectSlug.tsx",
      lineNumber: 113,
      columnNumber: 10,
    },
    this,
  );
}
_s3(Project, "8k3aRM7CF0PHfZsSg3U8bv2n1s0=", false, () => [useLoaderData, media_store_default, project_store_default]);
_c5 = Project;
let _c5;
$RefreshReg$(_c5, "Project");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export { Project as default, meta };
//# sourceMappingURL=/build/routes/_projects.$projectSlug-3XLVWIQW.js.map
