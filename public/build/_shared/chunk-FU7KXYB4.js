import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { Select } from "/build/_shared/chunk-4LDC6MNX.js";
import { require_react } from "/build/_shared/chunk-BOXFZXVX.js";
import { HiOutlinePhoto, HiPlus, HiXMark } from "/build/_shared/chunk-HNJHG76H.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import { inputMessage_default } from "/build/_shared/chunk-UPT2TWCH.js";
import { Label, create } from "/build/_shared/chunk-WBSKMFFV.js";
import { useFetcher, useParams, useSearchParams } from "/build/_shared/chunk-WQXRAIMQ.js";
import { Input } from "/build/_shared/chunk-X22ZLMVK.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";
import { require_lodash } from "/build/_shared/chunk-Z7H33W4S.js";

// app/store/content.store.ts
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/store/content.store.ts",
  );
  import.meta.hot.lastModified = "1709203020634.4302";
}
const useContentStore = create((set) => ({
  contentSheetState: {
    isOpen: false,
    action: void 0,
    setIsOpen: (isOpen) =>
      set((state) => ({
        contentSheetState: {
          ...state.contentSheetState,
          isOpen,
        },
      })),
    setIsOpenAndAction: (isOpen, action) =>
      set((state) => ({
        contentSheetState: { ...state.contentSheetState, isOpen, action },
      })),
    row: void 0,
    setIsOpenAndActionAndRowId: (isOpen, action, row) =>
      set((state) => ({
        contentSheetState: {
          ...state.contentSheetState,
          isOpen,
          action,
          row,
        },
      })),
  },
  richTextEditorDialogState: {
    isOpen: false,
    setIsOpen: (isOpen) =>
      set((state) => ({
        richTextEditorDialogState: {
          ...state.richTextEditorDialogState,
          isOpen,
        },
      })),
  },
  selectMediaDialogState: {
    isOpen: false,
    setIsOpen: (isOpen) =>
      set((state) => ({
        selectMediaDialogState: {
          ...state.selectMediaDialogState,
          isOpen,
        },
      })),
    field: void 0,
    multiple: false,
    setIsOpenAndFieldAndMultiple: (isOpen, field, multiple) =>
      set((state) => ({
        selectMediaDialogState: {
          ...state.selectMediaDialogState,
          isOpen,
          field,
          multiple,
        },
      })),
    medias: {},
    setMedias: (field, medias) =>
      set((state) => ({
        selectMediaDialogState: {
          ...state.selectMediaDialogState,
          medias: {
            ...state.selectMediaDialogState.medias,
            [field]: medias,
          },
        },
      })),
  },
}));
const content_store_default = useContentStore;

// app/components/content/fieldSwitch.tsx
const import_react3 = __toESM(require_react(), 1);

// app/components/content/selectWithFetcher.tsx
const import_react = __toESM(require_react(), 1);
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/content/selectWithFetcher.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/content/selectWithFetcher.tsx",
  );
  import.meta.hot.lastModified = "1709149538243.0173";
}
function SelectWithFetcher({
  label,
  defaultSelected = [],
  selected = [],
  labelFieldName,
  url,
  setSelected,
  required = false,
  multiple = false,
}) {
  _s();
  const [data, setData] = (0, import_react.useState)([...selected]);
  const fetcher = useFetcher();
  (0, import_react.useEffect)(() => {
    fetcher.load(url);
  }, []);
  (0, import_react.useEffect)(() => {
    let _a;
    let _b;
    if (fetcher.data) {
      setData(
        (_b = (_a = fetcher.data) == null ? void 0 : _a.data) == null
          ? void 0
          : _b.map((value) => ({
              id: value.id,
              label: value[labelFieldName],
            })),
      );
    }
  }, [fetcher.data]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    Select,
    { label, values: data, selected, setSelected, required, multiple },
    void 0,
    false,
    {
      fileName: "app/components/content/selectWithFetcher.tsx",
      lineNumber: 49,
      columnNumber: 10,
    },
    this,
  );
}
_s(SelectWithFetcher, "YsDIA/yQIAHvA5Xwk3BscRGzaQ4=", false, () => [useFetcher]);
_c = SelectWithFetcher;
let _c;
$RefreshReg$(_c, "SelectWithFetcher");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/store/wyiwyg.store.ts
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/store/wyiwyg.store.ts",
  );
  import.meta.hot.lastModified = "1709203020634.7993";
}
const useWysiwygState = create((set) => ({
  text: {},
  setText: (id, field, value) =>
    set((state) => ({
      text: { ...state.text, [id]: { [field]: value } },
    })),
}));
const wyiwyg_store_default = useWysiwygState;

// app/components/content/fieldSwitch.tsx
const import_lodash = __toESM(require_lodash(), 1);
const import_jsx_dev_runtime2 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/content/fieldSwitch.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s2 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/content/fieldSwitch.tsx",
  );
  import.meta.hot.lastModified = "1709204364027.0505";
}
function FieldSwitch({ field, values, setValues, relation, source = "models", error = void 0 }) {
  let _a;
  let _b;
  let _c3;
  let _d;
  let _e;
  let _f;
  let _g;
  let _h;
  _s2();
  const params = useParams();
  const [searchParams] = useSearchParams();
  const text = wyiwyg_store_default((state) => state.text);
  const setText = wyiwyg_store_default((state) => state.setText);
  const { contentSheetState, richTextEditorDialogState, selectMediaDialogState } = content_store_default(
    (state) => state,
  );
  (0, import_react3.useEffect)(() => {
    if (contentSheetState.isOpen) {
      selectMediaDialogState.setMedias(field.physical_name, values[field.physical_name]);
    } else {
      selectMediaDialogState.setMedias(field.physical_name, []);
    }
  }, [contentSheetState.isOpen]);
  switch (field.type) {
    case 0 /* TEXT */:
      return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
        "div",
        {
          className: source === "models" ? "w-64" : "w-full",
          children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
            Input,
            {
              label: field.logical_name,
              type: "text",
              name: field.physical_name,
              placeholder: field.placeholder || field.logical_name,
              value: values[field.physical_name],
              setValue: (value) => {
                setValues({
                  ...values,
                  [field.physical_name]: value,
                });
              },
              required: field.required,
              error,
            },
            void 0,
            false,
            {
              fileName: "app/components/content/fieldSwitch.tsx",
              lineNumber: 62,
              columnNumber: 11,
            },
            this,
          ),
        },
        void 0,
        false,
        {
          fileName: "app/components/content/fieldSwitch.tsx",
          lineNumber: 61,
          columnNumber: 14,
        },
        this,
      );
    case 1 /* FORMATTED_TEXT */:
      if (
        ((_a = text[searchParams.get("id")]) == null ? void 0 : _a[field.physical_name]) === void 0 &&
        values[field.physical_name]
      ) {
        setText(searchParams.get("id"), field.physical_name, JSON.stringify(values[field.physical_name]));
      }
      return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
        "div",
        {
          className: source === "models" ? "col-span-2" : "col-span-1",
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              "input",
              {
                type: "hidden",
                name: field.physical_name,
                value:
                  (_c3 = (_b = text[searchParams.get("id")]) == null ? void 0 : _b[field.physical_name]) != null
                    ? _c3
                    : "",
              },
              void 0,
              false,
              {
                fileName: "app/components/content/fieldSwitch.tsx",
                lineNumber: 74,
                columnNumber: 11,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              Label,
              {
                children: [
                  field.logical_name,
                  field.required &&
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                      "span",
                      { className: "text-error ml-0.5", children: "*" },
                      void 0,
                      false,
                      {
                        fileName: "app/components/content/fieldSwitch.tsx",
                        lineNumber: 77,
                        columnNumber: 32,
                      },
                      this,
                    ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/content/fieldSwitch.tsx",
                lineNumber: 75,
                columnNumber: 11,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              "button",
              {
                type: "button",
                className:
                  "w-full px-8 py-2 text-sm font-semibold text-black uppercase rounded-lg outline-none bg-gray-94 text-opacity-70 hover:bg-gray-84",
                onClick: () => {
                  richTextEditorDialogState.setIsOpen(true);
                },
                children: "Apri editor",
              },
              void 0,
              false,
              {
                fileName: "app/components/content/fieldSwitch.tsx",
                lineNumber: 79,
                columnNumber: 11,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/content/fieldSwitch.tsx",
          lineNumber: 73,
          columnNumber: 14,
        },
        this,
      );
    case 2 /* EMAIL */:
      return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
        "div",
        {
          className: source === "models" ? "w-64" : "w-full",
          children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
            Input,
            {
              label: field.logical_name,
              type: "email",
              name: field.physical_name,
              placeholder: field.placeholder || field.logical_name,
              value: values[field.physical_name],
              setValue: (value) => {
                setValues({
                  ...values,
                  [field.physical_name]: value,
                });
              },
              required: field.required,
              error,
            },
            void 0,
            false,
            {
              fileName: "app/components/content/fieldSwitch.tsx",
              lineNumber: 87,
              columnNumber: 11,
            },
            this,
          ),
        },
        void 0,
        false,
        {
          fileName: "app/components/content/fieldSwitch.tsx",
          lineNumber: 86,
          columnNumber: 14,
        },
        this,
      );
    case 3 /* HIDDEN_TEXT */:
      return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
        "div",
        {
          className: source === "models" ? "w-64" : "w-full",
          children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
            Input,
            {
              label: field.logical_name,
              type: "password",
              name: field.physical_name,
              placeholder: field.placeholder || field.logical_name,
              value: values[field.physical_name],
              setValue: (value) => {
                setValues({
                  ...values,
                  [field.physical_name]: value,
                });
              },
              required: field.required,
              error,
            },
            void 0,
            false,
            {
              fileName: "app/components/content/fieldSwitch.tsx",
              lineNumber: 96,
              columnNumber: 11,
            },
            this,
          ),
        },
        void 0,
        false,
        {
          fileName: "app/components/content/fieldSwitch.tsx",
          lineNumber: 95,
          columnNumber: 14,
        },
        this,
      );
    case 4 /* NUMBER */:
      return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
        "div",
        {
          className: source === "models" ? "w-64" : "w-full",
          children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
            Input,
            {
              label: field.logical_name,
              type: "number",
              name: field.physical_name,
              placeholder: field.placeholder || field.logical_name,
              value: values[field.physical_name],
              setValue: (value) => {
                setValues({
                  ...values,
                  [field.physical_name]: value,
                });
              },
              required: field.required,
              error,
            },
            void 0,
            false,
            {
              fileName: "app/components/content/fieldSwitch.tsx",
              lineNumber: 105,
              columnNumber: 11,
            },
            this,
          ),
        },
        void 0,
        false,
        {
          fileName: "app/components/content/fieldSwitch.tsx",
          lineNumber: 104,
          columnNumber: 14,
        },
        this,
      );
    case 8 /* DECIMAL_NUMBER */:
      return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
        "div",
        {
          className: source === "models" ? "w-64" : "w-full",
          children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
            Input,
            {
              label: field.logical_name,
              type: "number",
              name: field.physical_name,
              placeholder: field.placeholder || field.logical_name,
              value: Number.parseFloat(values[field.physical_name]).toFixed(2).toString(),
              setValue: (value) => {
                setValues({
                  ...values,
                  [field.physical_name]: value,
                });
              },
              required: field.required,
              error,
            },
            void 0,
            false,
            {
              fileName: "app/components/content/fieldSwitch.tsx",
              lineNumber: 114,
              columnNumber: 11,
            },
            this,
          ),
        },
        void 0,
        false,
        {
          fileName: "app/components/content/fieldSwitch.tsx",
          lineNumber: 113,
          columnNumber: 14,
        },
        this,
      );
    case 5 /* DATE */:
      return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
        "div",
        {
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              "input",
              { type: "hidden", name: field.physical_name, value: values[field.physical_name] },
              void 0,
              false,
              {
                fileName: "app/components/content/fieldSwitch.tsx",
                lineNumber: 123,
                columnNumber: 11,
              },
              this,
            ),
            field.logical_name &&
              /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                Label,
                {
                  children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                    "div",
                    {
                      className: "flex flex-row justify-center",
                      children: [
                        field.logical_name,
                        field.required &&
                          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                            "span",
                            { className: "text-error ml-0.5", children: "*" },
                            void 0,
                            false,
                            {
                              fileName: "app/components/content/fieldSwitch.tsx",
                              lineNumber: 127,
                              columnNumber: 36,
                            },
                            this,
                          ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "app/components/content/fieldSwitch.tsx",
                      lineNumber: 125,
                      columnNumber: 15,
                    },
                    this,
                  ),
                },
                void 0,
                false,
                {
                  fileName: "app/components/content/fieldSwitch.tsx",
                  lineNumber: 124,
                  columnNumber: 34,
                },
                this,
              ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              "input",
              {
                className: "flex flex-row items-center w-64 px-4 py-3 text-sm border rounded-lg border-gray-84",
                type: "date",
                name: `${field.physical_name}_date`,
                onChange: (e) => {
                  setValues({
                    ...values,
                    [field.physical_name]: e.target.value,
                  });
                },
              },
              void 0,
              false,
              {
                fileName: "app/components/content/fieldSwitch.tsx",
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
          fileName: "app/components/content/fieldSwitch.tsx",
          lineNumber: 122,
          columnNumber: 14,
        },
        this,
      );
    case 6 /* MEDIA */:
      return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
        "div",
        {
          className: source === "models" ? "col-span-2" : "col-span-1",
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              Label,
              {
                children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                  "div",
                  {
                    className: "flex flex-row justify-center",
                    children: [
                      field.logical_name,
                      field.required &&
                        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                          "span",
                          { className: "text-error ml-0.5", children: "*" },
                          void 0,
                          false,
                          {
                            fileName: "app/components/content/fieldSwitch.tsx",
                            lineNumber: 142,
                            columnNumber: 34,
                          },
                          this,
                        ),
                    ],
                  },
                  void 0,
                  true,
                  {
                    fileName: "app/components/content/fieldSwitch.tsx",
                    lineNumber: 140,
                    columnNumber: 13,
                  },
                  this,
                ),
              },
              void 0,
              false,
              {
                fileName: "app/components/content/fieldSwitch.tsx",
                lineNumber: 139,
                columnNumber: 11,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              "input",
              {
                type: "hidden",
                name: field.physical_name,
                value: !selectMediaDialogState.medias[field.physical_name]
                  ? []
                  : selectMediaDialogState.medias[field.physical_name].map((f) => f.id).join(","),
              },
              void 0,
              false,
              {
                fileName: "app/components/content/fieldSwitch.tsx",
                lineNumber: 146,
                columnNumber: 11,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              "input",
              { type: "hidden", name: field.physical_name, value: [] },
              void 0,
              false,
              {
                fileName: "app/components/content/fieldSwitch.tsx",
                lineNumber: 148,
                columnNumber: 11,
              },
              this,
            ),
            selectMediaDialogState.medias[field.physical_name] &&
            selectMediaDialogState.medias[field.physical_name].length > 0
              ? /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                  "div",
                  {
                    className: "flex flex-col p-2 bg-gray-94 space-y-2 rounded-lg",
                    children:
                      (_d = selectMediaDialogState.medias[field.physical_name]) == null
                        ? void 0
                        : _d.map((file) =>
                            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                              "div",
                              {
                                className:
                                  "w-full border border-gray-84 p-4 rounded-lg flex flex-col space-y-4 bg-white",
                                children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                                  "div",
                                  {
                                    className: "flex flex-row space-x-2 justify-between items-center w-full",
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                                        "div",
                                        {
                                          className: "flex flex-row space-x-2 justify-center items-center",
                                          children: [
                                            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                                              HiOutlinePhoto,
                                              {},
                                              void 0,
                                              false,
                                              {
                                                fileName: "app/components/content/fieldSwitch.tsx",
                                                lineNumber: 154,
                                                columnNumber: 23,
                                              },
                                              this,
                                            ),
                                            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                                              "p",
                                              {
                                                className: "text-black text-opacity-70 text-sm font-medium",
                                                children: file.name,
                                              },
                                              void 0,
                                              false,
                                              {
                                                fileName: "app/components/content/fieldSwitch.tsx",
                                                lineNumber: 156,
                                                columnNumber: 23,
                                              },
                                              this,
                                            ),
                                          ],
                                        },
                                        void 0,
                                        true,
                                        {
                                          fileName: "app/components/content/fieldSwitch.tsx",
                                          lineNumber: 153,
                                          columnNumber: 21,
                                        },
                                        this,
                                      ),
                                      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                                        HiXMark,
                                        {
                                          size: 16,
                                          className: "cursor-pointer stroke-1",
                                          onClick: () => {
                                            let _a2;
                                            selectMediaDialogState.setMedias(
                                              field.physical_name,
                                              (_a2 = selectMediaDialogState.medias[field.physical_name]) == null
                                                ? void 0
                                                : _a2.filter((f) => f.id !== file.id),
                                            );
                                          },
                                        },
                                        void 0,
                                        false,
                                        {
                                          fileName: "app/components/content/fieldSwitch.tsx",
                                          lineNumber: 159,
                                          columnNumber: 21,
                                        },
                                        this,
                                      ),
                                    ],
                                  },
                                  void 0,
                                  true,
                                  {
                                    fileName: "app/components/content/fieldSwitch.tsx",
                                    lineNumber: 152,
                                    columnNumber: 19,
                                  },
                                  this,
                                ),
                              },
                              file.name,
                              false,
                              {
                                fileName: "app/components/content/fieldSwitch.tsx",
                                lineNumber: 151,
                                columnNumber: 80,
                              },
                              this,
                            ),
                          ),
                  },
                  void 0,
                  false,
                  {
                    fileName: "app/components/content/fieldSwitch.tsx",
                    lineNumber: 150,
                    columnNumber: 130,
                  },
                  this,
                )
              : /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                  "button",
                  {
                    className:
                      "flex flex-col items-center justify-center w-full h-32 bg-white border rounded-lg border-gray-84",
                    type: "button",
                    onClick: () => {
                      let _a2;
                      selectMediaDialogState.setIsOpenAndFieldAndMultiple(
                        true,
                        field.physical_name,
                        (_a2 = field.multiple_values) != null ? _a2 : false,
                      );
                    },
                    children: [
                      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                        HiPlus,
                        { className: "stroke-1 text-gray-40", size: 24 },
                        void 0,
                        false,
                        {
                          fileName: "app/components/content/fieldSwitch.tsx",
                          lineNumber: 167,
                          columnNumber: 15,
                        },
                        this,
                      ),
                      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                        "p",
                        { className: "font-semibold text-gray-40", children: "Carica un file" },
                        void 0,
                        false,
                        {
                          fileName: "app/components/content/fieldSwitch.tsx",
                          lineNumber: 168,
                          columnNumber: 15,
                        },
                        this,
                      ),
                    ],
                  },
                  void 0,
                  true,
                  {
                    fileName: "app/components/content/fieldSwitch.tsx",
                    lineNumber: 164,
                    columnNumber: 22,
                  },
                  this,
                ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              inputMessage_default,
              { type: "error", error },
              void 0,
              false,
              {
                fileName: "app/components/content/fieldSwitch.tsx",
                lineNumber: 171,
                columnNumber: 11,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/content/fieldSwitch.tsx",
          lineNumber: 138,
          columnNumber: 14,
        },
        this,
      );
    case 7 /* RELATION */: {
      const isManyToMany = field.relation.relation_type === "NxN" /* MANY_TO_MANY */;
      return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
        "div",
        {
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              "input",
              {
                type: "hidden",
                name: field.physical_name,
                value:
                  ((_e = values[field.physical_name]) == null ? void 0 : _e.values) &&
                  import_lodash.default.isArray((_f = values[field.physical_name]) == null ? void 0 : _f.values)
                    ? (_g = values[field.physical_name]) == null
                      ? void 0
                      : _g.values.map((element) => element.id).join(",")
                    : "",
              },
              void 0,
              false,
              {
                fileName: "app/components/content/fieldSwitch.tsx",
                lineNumber: 177,
                columnNumber: 11,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              SelectWithFetcher,
              {
                label: field.logical_name,
                url: `/api/${params.projectSlug}/models/${params.slug}/relation/${field.id}`,
                labelFieldName: (_h = relation == null ? void 0 : relation.physical_name) != null ? _h : "id",
                selected: _getSelectedValues(values[field.physical_name], field.relation.physical_name),
                setSelected: (valuesToAdd) => {
                  setValues({
                    ...values,
                    [field.physical_name]: {
                      label: field.relation.physical_name,
                      values: [...valuesToAdd],
                    },
                  });
                },
                required: field.required,
                multiple: isManyToMany,
              },
              void 0,
              false,
              {
                fileName: "app/components/content/fieldSwitch.tsx",
                lineNumber: 178,
                columnNumber: 11,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              inputMessage_default,
              { type: "error", error },
              void 0,
              false,
              {
                fileName: "app/components/content/fieldSwitch.tsx",
                lineNumber: 188,
                columnNumber: 11,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/content/fieldSwitch.tsx",
          lineNumber: 176,
          columnNumber: 16,
        },
        this,
      );
    }
    default:
      return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
        "div",
        { children: "Non supportato" },
        void 0,
        false,
        {
          fileName: "app/components/content/fieldSwitch.tsx",
          lineNumber: 192,
          columnNumber: 14,
        },
        this,
      );
  }
}
_s2(FieldSwitch, "+K8tFBXHB8PdhEV4igN3LYT2RWc=", false, () => [
  useParams,
  useSearchParams,
  wyiwyg_store_default,
  wyiwyg_store_default,
  content_store_default,
]);
_c2 = FieldSwitch;
const _getSelectedValues = (relationData, label) => {
  if (!relationData && !(relationData == null ? void 0 : relationData.values)) return [];
  const values = relationData.values;
  if (!values) return [];
  const result = values.map((value) => {
    let _a;
    return {
      id: value.id,
      label: (_a = value.label) != null ? _a : value[label],
    };
  });
  return result;
};
let _c2;
$RefreshReg$(_c2, "FieldSwitch");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

export { wyiwyg_store_default, content_store_default, FieldSwitch };
//# sourceMappingURL=/build/_shared/chunk-FU7KXYB4.js.map
