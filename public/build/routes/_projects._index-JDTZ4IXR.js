import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import "/build/_shared/chunk-73VVEJMQ.js";
import { require_react } from "/build/_shared/chunk-BOXFZXVX.js";
import { generateRandomSmallHash, require_slugify } from "/build/_shared/chunk-EBXPWJPY.js";
import { require_node } from "/build/_shared/chunk-G7CHZRZX.js";
import "/build/_shared/chunk-GIAAE3CH.js";
import { HiArrowPath, HiOutlinePhoto, HiPlus } from "/build/_shared/chunk-HNJHG76H.js";
import { Button, actions_constants_default } from "/build/_shared/chunk-JVB3PO4V.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import { project_store_default } from "/build/_shared/chunk-TXTFUIFL.js";
import { inputMessage_default } from "/build/_shared/chunk-UPT2TWCH.js";
import "/build/_shared/chunk-UWV35TSL.js";
import { require_session } from "/build/_shared/chunk-V22J52NZ.js";
import { Dialog } from "/build/_shared/chunk-WBSKMFFV.js";
import { Link, useFetcher, useLoaderData } from "/build/_shared/chunk-WQXRAIMQ.js";
import { Input } from "/build/_shared/chunk-X22ZLMVK.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";

// app/routes/_projects._index.tsx
const import_node = __toESM(require_node(), 1);
const import_react5 = __toESM(require_react(), 1);

// app/components/projects/dialogs/addProjectDialog.tsx
const import_react2 = __toESM(require_react(), 1);
const import_slugify = __toESM(require_slugify(), 1);
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/projects/dialogs/addProjectDialog.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/projects/dialogs/addProjectDialog.tsx",
  );
  import.meta.hot.lastModified = "1709204364035.6123";
}
function AddProjectDialog() {
  _s();
  const projects = useFetcher();
  const projectState = project_store_default((state) => state);
  const [errors, setErrors] = (0, import_react2.useState)({
    name: void 0,
    logo: void 0,
  });
  const [values, setValues] = (0, import_react2.useState)({
    logical_name: "",
    physical_name: "",
    logo: {
      name: "",
      path: "",
      file: "",
      original: void 0,
    },
  });
  (0, import_react2.useEffect)(() => {
    setValues((currentState) => ({
      ...currentState,
      physical_name: (0, import_slugify.default)(currentState.logical_name.toLowerCase(), "_"),
    }));
    setErrors((currentState) => ({
      ...currentState,
      name: void 0,
    }));
  }, [values.logical_name]);
  (0, import_react2.useEffect)(() => {
    setErrors((currentState) => ({
      ...currentState,
      logo: void 0,
    }));
  }, [values.logo]);
  const [uploadedFile, setUploadedFile] = (0, import_react2.useState)(void 0);
  (0, import_react2.useEffect)(() => {
    if (uploadedFile) {
      setValues((currentState) => ({
        ...currentState,
        logo: {
          name: uploadedFile.name,
          path: uploadedFile.name,
          file: URL.createObjectURL(uploadedFile),
          original: uploadedFile,
        },
      }));
    }
  }, [uploadedFile]);
  (0, import_react2.useEffect)(() => {
    const response = projects.data;
    if (response == null ? void 0 : response.data) {
      console.log(response.data);
      if (response.success) {
        projectState.projectDialogState.setIsOpen(false);
        setValues({
          logical_name: "",
          physical_name: "",
          logo: {
            name: "",
            path: "",
            file: "",
            original: void 0,
          },
        });
        setErrors({
          name: void 0,
          logo: void 0,
        });
      } else {
        setErrors({
          ...errors,
          ...response.data,
        });
      }
    }
  }, [projects]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    Dialog,
    {
      title: "Crea un progetto",
      dialogState: projectState.projectDialogState,
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
        projects.Form,
        {
          method: "POST",
          className: "space-y-6",
          encType: "multipart/form-data",
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "input",
              { type: "hidden", name: "action", value: actions_constants_default.ADD_PROJECT },
              void 0,
              false,
              {
                fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                lineNumber: 112,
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
                      className: "space-y-1",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                          "div",
                          {
                            className: "flex flex-row space-x-4",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                "div",
                                {
                                  className: "w-64",
                                  children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                    Input,
                                    {
                                      name: "logical_name",
                                      type: "text",
                                      label: "Nome",
                                      placeholder: "ACME project",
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
                                      fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                                      lineNumber: 118,
                                      columnNumber: 17,
                                    },
                                    this,
                                  ),
                                },
                                void 0,
                                false,
                                {
                                  fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                                  lineNumber: 117,
                                  columnNumber: 15,
                                },
                                this,
                              ),
                              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                "div",
                                {
                                  className: "w-64",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                      Input,
                                      {
                                        name: "physical_name_generator",
                                        type: "text",
                                        label: "Identificatore",
                                        placeholder: "@acme-project",
                                        disabled: true,
                                        value: values.physical_name,
                                        setValue: (value) =>
                                          setValues({
                                            ...values,
                                            physical_name: value,
                                          }),
                                        action: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                          HiArrowPath,
                                          {
                                            size: 14,
                                            className: "cursor-pointer text-black",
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
                                            fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                                            lineNumber: 128,
                                            columnNumber: 27,
                                          },
                                          this,
                                        ),
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                                        lineNumber: 125,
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
                                        fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                                        lineNumber: 136,
                                        columnNumber: 17,
                                      },
                                      this,
                                    ),
                                  ],
                                },
                                void 0,
                                true,
                                {
                                  fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                                  lineNumber: 124,
                                  columnNumber: 15,
                                },
                                this,
                              ),
                            ],
                          },
                          void 0,
                          true,
                          {
                            fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                            lineNumber: 116,
                            columnNumber: 13,
                          },
                          this,
                        ),
                        errors.name &&
                          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                            "div",
                            {
                              children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                inputMessage_default,
                                { error: errors.name, type: "error" },
                                void 0,
                                false,
                                {
                                  fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                                  lineNumber: 141,
                                  columnNumber: 17,
                                },
                                this,
                              ),
                            },
                            void 0,
                            false,
                            {
                              fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                              lineNumber: 140,
                              columnNumber: 29,
                            },
                            this,
                          ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                      lineNumber: 115,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "div",
                    {
                      className: "space-y-1",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                          "div",
                          {
                            className:
                              "relative flex flex-col items-center justify-center w-full mt-4 border rounded-lg aspect-video border-gray-84",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                "img",
                                {
                                  src: values.logo.file,
                                  alt: "Uploaded file",
                                  className: values.logo.file ? "w-528 visible aspect-video object-contain" : "hidden",
                                },
                                void 0,
                                false,
                                {
                                  fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                                  lineNumber: 147,
                                  columnNumber: 15,
                                },
                                this,
                              ),
                              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                "div",
                                {
                                  className: values.logo.file && "hidden",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                      "input",
                                      {
                                        name: "file",
                                        id: "file",
                                        type: "file",
                                        className: "absolute inset-0 opacity-0 cursor-pointer",
                                        onChange: (e) => {
                                          let _a;
                                          setUploadedFile((_a = e.target.files) == null ? void 0 : _a[0]);
                                        },
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                                        lineNumber: 149,
                                        columnNumber: 17,
                                      },
                                      this,
                                    ),
                                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                      HiOutlinePhoto,
                                      { className: "text-gray-40", size: 32 },
                                      void 0,
                                      false,
                                      {
                                        fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                                        lineNumber: 152,
                                        columnNumber: 17,
                                      },
                                      this,
                                    ),
                                  ],
                                },
                                void 0,
                                true,
                                {
                                  fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                                  lineNumber: 148,
                                  columnNumber: 15,
                                },
                                this,
                              ),
                            ],
                          },
                          void 0,
                          true,
                          {
                            fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                            lineNumber: 146,
                            columnNumber: 13,
                          },
                          this,
                        ),
                        errors.logo &&
                          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                            "div",
                            {
                              children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                inputMessage_default,
                                { error: errors.logo, type: "error" },
                                void 0,
                                false,
                                {
                                  fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                                  lineNumber: 157,
                                  columnNumber: 17,
                                },
                                this,
                              ),
                            },
                            void 0,
                            false,
                            {
                              fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                              lineNumber: 156,
                              columnNumber: 29,
                            },
                            this,
                          ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                      lineNumber: 145,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                lineNumber: 114,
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
                          type: "button",
                          variant: "secondary",
                          onClick: () => {
                            projectState.projectDialogState.setIsOpen(false);
                            setValues({
                              logical_name: "",
                              physical_name: "",
                              logo: {
                                name: "",
                                path: "",
                                file: "",
                                original: void 0,
                              },
                            });
                            setErrors({
                              name: void 0,
                              logo: void 0,
                            });
                          },
                          children: "Annulla",
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                          lineNumber: 164,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                      lineNumber: 163,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "div",
                    {
                      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                        Button,
                        { type: "submit", children: "Crea" },
                        void 0,
                        false,
                        {
                          fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                          lineNumber: 185,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                      lineNumber: 184,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
                lineNumber: 162,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
          lineNumber: 111,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/projects/dialogs/addProjectDialog.tsx",
      lineNumber: 110,
      columnNumber: 10,
    },
    this,
  );
}
_s(AddProjectDialog, "J8pg+ak3qDjxAoitO9VzSwEcT5o=", false, () => [useFetcher, project_store_default]);
_c = AddProjectDialog;
let _c;
$RefreshReg$(_c, "AddProjectDialog");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/projects/projectCard.tsx
const import_jsx_dev_runtime2 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/projects/projectCard.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s2 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/projects/projectCard.tsx",
  );
  import.meta.hot.lastModified = "1709204364036.4958";
}
function ProjectCard({ project }) {
  _s2();
  const { inviteDialogState } = project_store_default((state) => state);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
    Link,
    {
      to: `${project.physicalName}/models/content`,
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
        "div",
        {
          className:
            "flex flex-col p-4 space-y-4 transition-colors bg-white border rounded-lg border-gray-94 hover:bg-gray-94 hover:bg-opacity-50",
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              "div",
              {
                className: "w-full",
                children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                  "img",
                  { src: project.logo.path, alt: project.logicalName, className: "h-10" },
                  void 0,
                  false,
                  {
                    fileName: "app/components/projects/projectCard.tsx",
                    lineNumber: 35,
                    columnNumber: 11,
                  },
                  this,
                ),
              },
              void 0,
              false,
              {
                fileName: "app/components/projects/projectCard.tsx",
                lineNumber: 34,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              "div",
              {
                className: "flex flex-col space-y-3",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                    "div",
                    {
                      className: "flex flex-row space-x-3 align-end",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                          "h3",
                          { className: "font-semibold leading-none text-black", children: project.logicalName },
                          void 0,
                          false,
                          {
                            fileName: "app/components/projects/projectCard.tsx",
                            lineNumber: 39,
                            columnNumber: 13,
                          },
                          this,
                        ),
                        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                          "span",
                          { className: "text-sm font-semibold text-gray-84", children: ["#", project.physicalName] },
                          void 0,
                          true,
                          {
                            fileName: "app/components/projects/projectCard.tsx",
                            lineNumber: 42,
                            columnNumber: 13,
                          },
                          this,
                        ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "app/components/projects/projectCard.tsx",
                      lineNumber: 38,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                    "div",
                    {
                      className: "flex flex-row items-center justify-between",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                          "div",
                          {
                            className: "px-2 py-1 font-medium rounded-sm bg-primary w-min",
                            children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                              "p",
                              { className: "text-xs text-black", children: "Professional" },
                              void 0,
                              false,
                              {
                                fileName: "app/components/projects/projectCard.tsx",
                                lineNumber: 48,
                                columnNumber: 15,
                              },
                              this,
                            ),
                          },
                          void 0,
                          false,
                          {
                            fileName: "app/components/projects/projectCard.tsx",
                            lineNumber: 47,
                            columnNumber: 13,
                          },
                          this,
                        ),
                        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                          "div",
                          {
                            className: "flex flex-row items-center space-x-2",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                                "button",
                                {
                                  className:
                                    "p-2 border border-black rounded-lg hover:bg-black hover:bg-opacity-5 border-opacity-5",
                                  onClick: (event) => {
                                    event.preventDefault();
                                    inviteDialogState.setProject(project);
                                    inviteDialogState.setIsOpen(true);
                                  },
                                  children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                                    HiPlus,
                                    {},
                                    void 0,
                                    false,
                                    {
                                      fileName: "app/components/projects/projectCard.tsx",
                                      lineNumber: 56,
                                      columnNumber: 17,
                                    },
                                    this,
                                  ),
                                },
                                void 0,
                                false,
                                {
                                  fileName: "app/components/projects/projectCard.tsx",
                                  lineNumber: 51,
                                  columnNumber: 15,
                                },
                                this,
                              ),
                              /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                                "div",
                                {
                                  className: "flex flex-row -space-x-2.5",
                                  children: project.admins.map((admin) =>
                                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                                      "div",
                                      {
                                        className:
                                          "flex items-center justify-center w-10 h-10 text-sm rounded-full bg-gray-94",
                                        children: [admin.firstname.charAt(0), admin.lastname.charAt(0)],
                                      },
                                      admin.id,
                                      true,
                                      {
                                        fileName: "app/components/projects/projectCard.tsx",
                                        lineNumber: 59,
                                        columnNumber: 46,
                                      },
                                      this,
                                    ),
                                  ),
                                },
                                void 0,
                                false,
                                {
                                  fileName: "app/components/projects/projectCard.tsx",
                                  lineNumber: 58,
                                  columnNumber: 15,
                                },
                                this,
                              ),
                            ],
                          },
                          void 0,
                          true,
                          {
                            fileName: "app/components/projects/projectCard.tsx",
                            lineNumber: 50,
                            columnNumber: 13,
                          },
                          this,
                        ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "app/components/projects/projectCard.tsx",
                      lineNumber: 46,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/projects/projectCard.tsx",
                lineNumber: 37,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/projects/projectCard.tsx",
          lineNumber: 33,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/projects/projectCard.tsx",
      lineNumber: 32,
      columnNumber: 10,
    },
    this,
  );
}
_s2(ProjectCard, "umNTbgQ3dMD2dDFpJKeCHPViCoE=", false, () => [project_store_default]);
_c2 = ProjectCard;
let _c2;
$RefreshReg$(_c2, "ProjectCard");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/routes/_projects._index.tsx
const import_session = __toESM(require_session(), 1);
const import_jsx_dev_runtime3 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/routes/_projects._index.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s3 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/routes/_projects._index.tsx",
  );
  import.meta.hot.lastModified = "1707482591348.4382";
}
const meta = () => [
  {
    title: "Projects | Chow",
  },
];
function Index() {
  _s3();
  const { projects } = useLoaderData();
  const { setProjects, projectDialogState } = project_store_default((state) => state);
  (0, import_react5.useEffect)(() => {
    if (setProjects) {
      setProjects(projects);
    }
  }, [projects, setProjects]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
    "div",
    {
      className: "flex flex-col h-full px-4 py-4 space-y-4",
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
          "div",
          {
            className: "flex flex-row items-center justify-between",
            children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                "h1",
                { className: "font-semibold", children: "I tuoi progetti" },
                void 0,
                false,
                {
                  fileName: "app/routes/_projects._index.tsx",
                  lineNumber: 84,
                  columnNumber: 9,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                Button,
                {
                  onClick: () => {
                    projectDialogState.setIsOpen(true);
                  },
                  children: "Crea un progetto",
                },
                void 0,
                false,
                {
                  fileName: "app/routes/_projects._index.tsx",
                  lineNumber: 85,
                  columnNumber: 9,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/routes/_projects._index.tsx",
            lineNumber: 83,
            columnNumber: 7,
          },
          this,
        ),
        projects.length === 0
          ? /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              "div",
              {
                className: "flex items-center justify-center flex-1 w-full",
                children: /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                  "p",
                  { children: "Non hai ancora creato nessun progetto." },
                  void 0,
                  false,
                  {
                    fileName: "app/routes/_projects._index.tsx",
                    lineNumber: 93,
                    columnNumber: 11,
                  },
                  this,
                ),
              },
              void 0,
              false,
              {
                fileName: "app/routes/_projects._index.tsx",
                lineNumber: 92,
                columnNumber: 32,
              },
              this,
            )
          : /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              "div",
              {
                className: "grid grid-cols-2 gap-4 xl:grid-cols-3 2xl:grid-cols-4",
                children: projects.map((project) =>
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    ProjectCard,
                    { project },
                    project.id,
                    false,
                    {
                      fileName: "app/routes/_projects._index.tsx",
                      lineNumber: 95,
                      columnNumber: 36,
                    },
                    this,
                  ),
                ),
              },
              void 0,
              false,
              {
                fileName: "app/routes/_projects._index.tsx",
                lineNumber: 94,
                columnNumber: 18,
              },
              this,
            ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
          AddProjectDialog,
          {},
          void 0,
          false,
          {
            fileName: "app/routes/_projects._index.tsx",
            lineNumber: 98,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/routes/_projects._index.tsx",
      lineNumber: 82,
      columnNumber: 10,
    },
    this,
  );
}
_s3(Index, "y9omhUBptD9ihQRJ6dy8u7lThoM=", false, () => [useLoaderData, project_store_default]);
_c3 = Index;
let _c3;
$RefreshReg$(_c3, "Index");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export { Index as default, meta };
//# sourceMappingURL=/build/routes/_projects._index-JDTZ4IXR.js.map
