import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { Select } from "/build/_shared/chunk-4LDC6MNX.js";
import { getFieldType, relationTypes_constants_default } from "/build/_shared/chunk-73VVEJMQ.js";
import { require_react } from "/build/_shared/chunk-BOXFZXVX.js";
import { TextArea } from "/build/_shared/chunk-E4GXXL6C.js";
import { generateRandomSmallHash, require_slugify } from "/build/_shared/chunk-EBXPWJPY.js";
import { HiArrowPath } from "/build/_shared/chunk-HNJHG76H.js";
import { Button, actions_constants_default } from "/build/_shared/chunk-JVB3PO4V.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import { editor_store_default } from "/build/_shared/chunk-TDETTBEG.js";
import { inputMessage_default } from "/build/_shared/chunk-UPT2TWCH.js";
import { Dialog, Label } from "/build/_shared/chunk-WBSKMFFV.js";
import { useFetcher, useParams } from "/build/_shared/chunk-WQXRAIMQ.js";
import { Help, Input } from "/build/_shared/chunk-X22ZLMVK.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";

// app/components/models/editor/dialogs/field/fieldType.tsx
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/models/editor/dialogs/field/fieldType.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/models/editor/dialogs/field/fieldType.tsx",
  );
  import.meta.hot.lastModified = "1697149833091.3955";
}
function FieldType({ id, selected, onClick }) {
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "div",
    {
      className: `cursor-pointer flex flex-col justify-center items-center h-24 w-64 border border-gray-84 rounded-2xl ${
        selected === id && "border-primary bg-primary bg-opacity-5 transition-colors"
      }`,
      onClick: () => onClick(id),
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "div",
          {
            children: getFieldType({
              type: id,
              size: 20,
            }).icon,
          },
          void 0,
          false,
          {
            fileName: "app/components/models/editor/dialogs/field/fieldType.tsx",
            lineNumber: 28,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "div",
          { className: "h-1" },
          void 0,
          false,
          {
            fileName: "app/components/models/editor/dialogs/field/fieldType.tsx",
            lineNumber: 32,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "div",
          { className: "text-sm" },
          void 0,
          false,
          {
            fileName: "app/components/models/editor/dialogs/field/fieldType.tsx",
            lineNumber: 33,
            columnNumber: 7,
          },
          this,
        ),
        getFieldType({
          type: id,
        }).label,
      ],
    },
    id,
    true,
    {
      fileName: "app/components/models/editor/dialogs/field/fieldType.tsx",
      lineNumber: 27,
      columnNumber: 10,
    },
    this,
  );
}
_c = FieldType;
let _c;
$RefreshReg$(_c, "FieldType");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/models/editor/dialogs/field/field.dialog.tsx
const import_react4 = __toESM(require_react(), 1);
const import_slugify = __toESM(require_slugify(), 1);

// app/components/core/radio.tsx
const import_jsx_dev_runtime2 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/core/radio.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/core/radio.tsx",
  );
  import.meta.hot.lastModified = "1707482591320.2334";
}
function Radio({ name, label, info, options, value, setValue, disabled = false, required = false }) {
  return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
    "div",
    {
      children: [
        label &&
          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
            Label,
            {
              children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                "div",
                {
                  className: "flex flex-row justify-center",
                  children: [
                    label,
                    required &&
                      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                        "span",
                        { className: "text-error ml-0.5", children: "*" },
                        void 0,
                        false,
                        {
                          fileName: "app/components/core/radio.tsx",
                          lineNumber: 37,
                          columnNumber: 26,
                        },
                        this,
                      ),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                      Help,
                      { text: info },
                      void 0,
                      false,
                      {
                        fileName: "app/components/core/radio.tsx",
                        lineNumber: 38,
                        columnNumber: 13,
                      },
                      this,
                    ),
                  ],
                },
                void 0,
                true,
                {
                  fileName: "app/components/core/radio.tsx",
                  lineNumber: 35,
                  columnNumber: 11,
                },
                this,
              ),
            },
            void 0,
            false,
            {
              fileName: "app/components/core/radio.tsx",
              lineNumber: 34,
              columnNumber: 17,
            },
            this,
          ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
          "div",
          {
            className: "flex flex-row w-full space-x-4",
            children: options.map((option) =>
              /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                "div",
                {
                  className: `relative flex flex-row items-center justify-center w-full py-2 border rounded-lg 
            ${disabled ? "bg-gray-94 border-gray-84" : "border-gray-94"} ${
              value === option.id && "border-primary bg-primary bg-opacity-10"
            }`,
                  onChange: () => setValue(option.id),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                      "input",
                      {
                        type: "radio",
                        id: option.id.toString(),
                        name: `_${name}`,
                        value: option.id,
                        disabled,
                        className: `absolute top-0 bottom-0 w-full p-0 m-0 ml-0 opacity-0 ${
                          disabled ? "cursor-not-allowed" : "cursor-pointer"
                        }`,
                      },
                      void 0,
                      false,
                      {
                        fileName: "app/components/core/radio.tsx",
                        lineNumber: 45,
                        columnNumber: 13,
                      },
                      this,
                    ),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                      "input",
                      { type: "hidden", name, value },
                      void 0,
                      false,
                      {
                        fileName: "app/components/core/radio.tsx",
                        lineNumber: 46,
                        columnNumber: 13,
                      },
                      this,
                    ),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                      "label",
                      { className: "text-sm", children: option.label },
                      void 0,
                      false,
                      {
                        fileName: "app/components/core/radio.tsx",
                        lineNumber: 47,
                        columnNumber: 13,
                      },
                      this,
                    ),
                  ],
                },
                option.id,
                true,
                {
                  fileName: "app/components/core/radio.tsx",
                  lineNumber: 43,
                  columnNumber: 32,
                },
                this,
              ),
            ),
          },
          void 0,
          false,
          {
            fileName: "app/components/core/radio.tsx",
            lineNumber: 42,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/components/core/radio.tsx",
      lineNumber: 33,
      columnNumber: 10,
    },
    this,
  );
}
_c2 = Radio;
let _c2;
$RefreshReg$(_c2, "Radio");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/models/editor/dialogs/field/advancedOptions.tsx
const import_react = __toESM(require_react(), 1);
const import_jsx_dev_runtime3 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/models/editor/dialogs/field/advancedOptions.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/models/editor/dialogs/field/advancedOptions.tsx",
  );
  import.meta.hot.lastModified = "1707482605115.0752";
}
function AdvancedOptions({ type, models = [], field, errors = {}, disabled = false }) {
  let _a;
  let _b;
  let _c5;
  let _d;
  let _e;
  let _f;
  let _g;
  let _h;
  _s();
  const params = useParams();
  const [placeholder, setPlaceholder] = (0, import_react.useState)((field == null ? void 0 : field.placeholder) || "");
  const [multipleValues, setMultipleValues] = (0, import_react.useState)(
    (field == null ? void 0 : field.multiple_values) || false,
  );
  const [numberType, setNumberType] = (0, import_react.useState)(
    (field == null ? void 0 : field.type) || 4 /* NUMBER */,
  );
  const [relationModel, setRelationModel] = (0, import_react.useState)(
    ((_a = field == null ? void 0 : field.relation) == null ? void 0 : _a.relation_model_id)
      ? [
          {
            id:
              (_c5 =
                (_b = models.find((model) => model.id === field.relation.relation_model_id)) == null
                  ? void 0
                  : _b.id) != null
                ? _c5
                : 0,
            label:
              (_e =
                (_d = models.find((model) => model.id === field.relation.relation_model_id)) == null
                  ? void 0
                  : _d.logical_name) != null
                ? _e
                : "",
          },
        ]
      : [
          {
            id: ((_f = models[0]) == null ? void 0 : _f.id) || 0,
            label: (_g = models[0]) == null ? void 0 : _g.physical_name,
          },
        ],
  );
  const [relationType, setRelationType] = (0, import_react.useState)(
    ((_h = relationTypes_constants_default.find((currentRelationType) => {
      let _a2;
      return (
        currentRelationType.value ===
        ((_a2 = field == null ? void 0 : field.relation) == null ? void 0 : _a2.relation_type)
      );
    })) == null
      ? void 0
      : _h.id) || 0,
  );
  const [selectedModelFields, setSelectedModelFields] = (0, import_react.useState)([]);
  const [relationLabel, setRelationLabel] = (0, import_react.useState)([
    {
      id: 0,
      label: "",
    },
  ]);
  (0, import_react.useEffect)(() => {
    if (type === 7 /* RELATION */) {
      const model = models.find((model2) => model2.id === relationModel[0].id);
      if (model) {
        fetch(`/api/${params.projectSlug}/models/${model.physical_name}`).then((response) => {
          response.json().then(({ data }) => {
            setSelectedModelFields(data.fields);
          });
        });
      }
    }
  }, [relationModel]);
  (0, import_react.useEffect)(() => {
    let _a2;
    let _b2;
    if (selectedModelFields || selectedModelFields[0]) {
      setRelationLabel([
        {
          id: ((_a2 = selectedModelFields[0]) == null ? void 0 : _a2.id) || 0,
          label: ((_b2 = selectedModelFields[0]) == null ? void 0 : _b2.logical_name) || "",
        },
      ]);
    }
  }, [selectedModelFields]);
  switch (type) {
    case 0 /* TEXT */:
    case 1 /* FORMATTED_TEXT */:
    case 2 /* EMAIL */:
    case 3 /* HIDDEN_TEXT */:
    case 5 /* DATE */:
      return /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
        "div",
        {
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              "input",
              { type: "hidden", name: "placeholder", value: placeholder },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                lineNumber: 85,
                columnNumber: 11,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              Input,
              {
                type: "text",
                label: "Placeholder",
                value: placeholder,
                setValue: setPlaceholder,
                placeholder: "Placeholder",
                info: "Inserisci il placeholder da visualizzare se il campo \xE8 vuoto.",
              },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                lineNumber: 87,
                columnNumber: 11,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              "div",
              { className: "h-1" },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                lineNumber: 89,
                columnNumber: 11,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              inputMessage_default,
              { type: "error", error: errors.placeholder },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                lineNumber: 90,
                columnNumber: 11,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
          lineNumber: 84,
          columnNumber: 14,
        },
        this,
      );
    case 4 /* NUMBER */:
    case 8 /* DECIMAL_NUMBER */:
      return /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
        "div",
        {
          className: "space-y-4",
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              "input",
              { type: "hidden", name: "placeholder", value: placeholder },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                lineNumber: 95,
                columnNumber: 11,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              "div",
              {
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    Input,
                    {
                      type: "text",
                      label: "Placeholder",
                      value: placeholder,
                      setValue: setPlaceholder,
                      placeholder: "Placeholder",
                      info: "Inserisci il placeholder da visualizzare se il campo \xE8 vuoto.",
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                      lineNumber: 98,
                      columnNumber: 13,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    "div",
                    { className: "h-1" },
                    void 0,
                    false,
                    {
                      fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                      lineNumber: 100,
                      columnNumber: 13,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    inputMessage_default,
                    { type: "error", error: errors.placeholder },
                    void 0,
                    false,
                    {
                      fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                      lineNumber: 101,
                      columnNumber: 13,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                lineNumber: 97,
                columnNumber: 11,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              Radio,
              {
                name: "number_type",
                label: "Tipo di numero",
                options: [
                  {
                    id: 4 /* NUMBER */,
                    label: "Numero intero",
                  },
                  {
                    id: 8 /* DECIMAL_NUMBER */,
                    label: "Numero decimale",
                  },
                ],
                value: numberType,
                setValue: setNumberType,
                disabled,
              },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                lineNumber: 103,
                columnNumber: 11,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
          lineNumber: 94,
          columnNumber: 14,
        },
        this,
      );
    case 6 /* MEDIA */:
      return /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
        Radio,
        {
          name: "multiple_values",
          label: "Valori multipli",
          info: "Seleziona se vuoi che il campo accetti pi\xF9 di un valore.",
          options: [
            {
              id: 0,
              label: "Singolo",
            },
            {
              id: 1,
              label: "Multiplo",
            },
          ],
          value: multipleValues ? 1 : 0,
          setValue: (value) => setMultipleValues(value === 1),
          disabled,
        },
        void 0,
        false,
        {
          fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
          lineNumber: 112,
          columnNumber: 14,
        },
        this,
      );
    case 7 /* RELATION */:
      return /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
        "div",
        {
          className: "space-y-4",
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              "input",
              { type: "hidden", name: "relation_model_id", value: relationModel[0].id },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                lineNumber: 121,
                columnNumber: 11,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              "input",
              { type: "hidden", name: "relation_label_field_id", value: relationLabel[0].id },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                lineNumber: 122,
                columnNumber: 11,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              "input",
              { type: "hidden", name: "relation_type", value: relationTypes_constants_default[relationType].value },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                lineNumber: 123,
                columnNumber: 11,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              "div",
              {
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    Select,
                    {
                      label: "Modello",
                      values: models.map((model) => ({
                        id: model.id,
                        label: model.logical_name,
                      })),
                      selected: relationModel,
                      setSelected: setRelationModel,
                      disabled,
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                      lineNumber: 126,
                      columnNumber: 13,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    "div",
                    { className: "h-1" },
                    void 0,
                    false,
                    {
                      fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                      lineNumber: 131,
                      columnNumber: 13,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    inputMessage_default,
                    { type: "error", error: errors.relationModelId },
                    void 0,
                    false,
                    {
                      fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                      lineNumber: 132,
                      columnNumber: 13,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                lineNumber: 125,
                columnNumber: 11,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              "div",
              {
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    Select,
                    {
                      label: "Label relazione",
                      values:
                        selectedModelFields == null
                          ? void 0
                          : selectedModelFields.map((field2) => ({
                              id: field2.id,
                              label: field2.logical_name,
                            })),
                      selected: relationLabel,
                      setSelected: setRelationLabel,
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                      lineNumber: 136,
                      columnNumber: 13,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    "div",
                    { className: "h-1" },
                    void 0,
                    false,
                    {
                      fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                      lineNumber: 141,
                      columnNumber: 13,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    inputMessage_default,
                    { type: "error", error: errors.relationLabelFieldId },
                    void 0,
                    false,
                    {
                      fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                      lineNumber: 142,
                      columnNumber: 13,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
                lineNumber: 135,
                columnNumber: 11,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              Radio,
              {
                name: "relation_type_radio",
                label: "Tipo di relazione",
                info: "Seleziona il tipo della relazione.",
                options: relationTypes_constants_default,
                value: relationType,
                setValue: setRelationType,
                disabled,
              },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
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
          fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
          lineNumber: 120,
          columnNumber: 14,
        },
        this,
      );
    default:
      return /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
        import_jsx_dev_runtime3.Fragment,
        { children: "Campo non supportato" },
        void 0,
        false,
        {
          fileName: "app/components/models/editor/dialogs/field/advancedOptions.tsx",
          lineNumber: 148,
          columnNumber: 14,
        },
        this,
      );
  }
}
_s(AdvancedOptions, "ROucSTkNtMmlvuWGjXoNE+IBXTA=", false, () => [useParams]);
_c3 = AdvancedOptions;
let _c3;
$RefreshReg$(_c3, "AdvancedOptions");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/models/editor/dialogs/field/field.dialog.tsx
const import_jsx_dev_runtime4 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/models/editor/dialogs/field/field.dialog.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s2 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/models/editor/dialogs/field/field.dialog.tsx",
  );
  import.meta.hot.lastModified = "1709204364032.9636";
}
function FieldDialog({ currentModel, models, type }) {
  let _a;
  _s2();
  const { fieldEditor, selectFieldType } = editor_store_default((state) => state);
  const fetcher = useFetcher();
  const [formState, setFormState] = (0, import_react4.useState)({
    [actions_constants_default.ADD_FIELD]: {
      isLoading: false,
    },
    [actions_constants_default.EDIT_FIELD]: {
      isLoading: false,
    },
    [actions_constants_default.DELETE_FIELD]: {
      isLoading: false,
    },
  });
  (0, import_react4.useEffect)(() => {
    fieldEditor.setErrors({
      generic: "",
      logicalName: "",
      physicalName: "",
      description: "",
      placeholder: "",
    });
    const data = fetcher.data;
    if (data && fetcher.state === "idle") {
      if (data.success) {
        fieldEditor.setIsOpen(false);
        selectFieldType.setIsOpen(false);
        fieldEditor.setValues({});
        fieldEditor.setErrors({});
        selectFieldType.setSelected(0);
      } else {
        fieldEditor.setErrors({
          ...fieldEditor.errors,
          ...data.data,
        });
      }
    }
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
      setFormState({
        [actions_constants_default.ADD_FIELD]: {
          isLoading: false,
        },
        [actions_constants_default.EDIT_FIELD]: {
          isLoading: false,
        },
        [actions_constants_default.DELETE_FIELD]: {
          isLoading: false,
        },
      });
    }
  }, [fetcher]);
  (0, import_react4.useEffect)(() => {
    fieldEditor.setErrors({});
  }, [fieldEditor.values]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
    Dialog,
    {
      dialogState: fieldEditor,
      title: "Aggiungi un campo",
      onClose: () => {
        fieldEditor.setErrors({});
        fieldEditor.setValues({});
      },
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
        fetcher.Form,
        {
          method: "POST",
          className: "space-y-6",
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
              "input",
              { type: "hidden", name: "field_type", value: selectFieldType.selected },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                lineNumber: 111,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
              "input",
              { type: "hidden", name: "model", value: currentModel.physical_name },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                lineNumber: 113,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
              "input",
              { type: "hidden", name: "model_id", value: currentModel.id },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                lineNumber: 114,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
              "input",
              { type: "hidden", name: "data_type", value: type },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                lineNumber: 115,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
              "input",
              {
                type: "hidden",
                name: "field",
                value: (_a = fieldEditor.currentField) == null ? void 0 : _a.physical_name,
              },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                lineNumber: 116,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
              "div",
              {
                className: "space-y-4",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                    "div",
                    {
                      children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                          "div",
                          {
                            className: "flex flex-row space-x-4",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                                "div",
                                {
                                  className: "w-60",
                                  children: /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                                    Input,
                                    {
                                      name: "logical_name",
                                      type: "text",
                                      label: "Nome",
                                      placeholder: "Titolo",
                                      value: fieldEditor.values.logical_name,
                                      setValue: (value) =>
                                        fieldEditor.setValues({
                                          ...fieldEditor.values,
                                          logical_name: value,
                                          physical_name: (0, import_slugify.default)(
                                            value == null ? void 0 : value.toLowerCase(),
                                            "_",
                                          ),
                                        }),
                                    },
                                    void 0,
                                    false,
                                    {
                                      fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                                      lineNumber: 122,
                                      columnNumber: 17,
                                    },
                                    this,
                                  ),
                                },
                                void 0,
                                false,
                                {
                                  fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                                  lineNumber: 121,
                                  columnNumber: 15,
                                },
                                this,
                              ),
                              /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                                "div",
                                {
                                  className: "w-60",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                                      Input,
                                      {
                                        name: "_physical_name",
                                        type: "text",
                                        label: "Identificatore",
                                        placeholder: "@titolo",
                                        disabled: true,
                                        value: fieldEditor.values.physical_name,
                                        setValue: (value) =>
                                          fieldEditor.setValues({
                                            ...fieldEditor.values,
                                            physical_name: value,
                                          }),
                                        action:
                                          fieldEditor.action === actions_constants_default.ADD_FIELD &&
                                          /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                                            HiArrowPath,
                                            {
                                              size: 14,
                                              className: "cursor-pointer",
                                              onClick: () => {
                                                if (fieldEditor.values.logical_name === "") return;
                                                fieldEditor.setValues({
                                                  ...fieldEditor.values,
                                                  physical_name: (0, import_slugify.default)(
                                                    `${fieldEditor.values.logical_name.toLowerCase()}_${generateRandomSmallHash()}`,
                                                    "_",
                                                  ),
                                                });
                                              },
                                            },
                                            void 0,
                                            false,
                                            {
                                              fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                                              lineNumber: 133,
                                              columnNumber: 71,
                                            },
                                            this,
                                          ),
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                                        lineNumber: 130,
                                        columnNumber: 17,
                                      },
                                      this,
                                    ),
                                    /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                                      "input",
                                      {
                                        type: "hidden",
                                        name: "physical_name",
                                        value: fieldEditor.values.physical_name,
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                                        lineNumber: 141,
                                        columnNumber: 17,
                                      },
                                      this,
                                    ),
                                  ],
                                },
                                void 0,
                                true,
                                {
                                  fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                                  lineNumber: 129,
                                  columnNumber: 15,
                                },
                                this,
                              ),
                            ],
                          },
                          void 0,
                          true,
                          {
                            fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                            lineNumber: 120,
                            columnNumber: 13,
                          },
                          this,
                        ),
                        /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                          "div",
                          { className: "h-1" },
                          void 0,
                          false,
                          {
                            fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                            lineNumber: 144,
                            columnNumber: 13,
                          },
                          this,
                        ),
                        /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                          inputMessage_default,
                          { type: "error", error: fieldEditor.errors.logicalName },
                          void 0,
                          false,
                          {
                            fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                            lineNumber: 145,
                            columnNumber: 13,
                          },
                          this,
                        ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                      lineNumber: 119,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                    TextArea,
                    {
                      name: "description",
                      label: "Descrizione",
                      placeholder: "Descrizione del campo",
                      value: fieldEditor.values.description,
                      setValue: (value) => {
                        fieldEditor.setValues({
                          ...fieldEditor.values,
                          description: value,
                        });
                      },
                      error: fieldEditor.errors.description,
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                      lineNumber: 147,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                    AdvancedOptions,
                    {
                      type: selectFieldType.selected,
                      models,
                      field: fieldEditor.currentField,
                      errors: fieldEditor.errors,
                      disabled: fieldEditor.action === actions_constants_default.EDIT_FIELD,
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                      lineNumber: 154,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                lineNumber: 118,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
              "input",
              { type: "hidden", name: "field", value: "" },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                lineNumber: 156,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
              inputMessage_default,
              { type: "error", error: fieldEditor.errors.generic },
              void 0,
              false,
              {
                fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                lineNumber: 158,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
              "div",
              {
                className: "flex flex-row justify-end space-x-4",
                children: [
                  fieldEditor.action === actions_constants_default.ADD_FIELD
                    ? /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                        "div",
                        {
                          children: /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                            Button,
                            {
                              variant: "secondary",
                              type: "button",
                              onClick: () => {
                                fieldEditor.setIsOpen(false);
                                fieldEditor.setErrors({});
                                fieldEditor.setValues({});
                              },
                              children: "Indietro",
                            },
                            void 0,
                            false,
                            {
                              fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                              lineNumber: 162,
                              columnNumber: 15,
                            },
                            this,
                          ),
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                          lineNumber: 161,
                          columnNumber: 55,
                        },
                        this,
                      )
                    : /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                        Button,
                        {
                          variant: "error",
                          type: "submit",
                          name: "action",
                          value: actions_constants_default.DELETE_FIELD,
                          loading: formState[actions_constants_default.DELETE_FIELD].isLoading,
                          children: "Elimina",
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                          lineNumber: 169,
                          columnNumber: 22,
                        },
                        this,
                      ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                    Button,
                    {
                      type: "submit",
                      name: "action",
                      value: fieldEditor.action,
                      loading: formState[fieldEditor.action].isLoading,
                      children: "Salva",
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                      lineNumber: 173,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
                lineNumber: 160,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
          lineNumber: 110,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/models/editor/dialogs/field/field.dialog.tsx",
      lineNumber: 106,
      columnNumber: 10,
    },
    this,
  );
}
_s2(FieldDialog, "x9Xr88NPFVI/y2VQUdZV9sfygRI=", false, () => [editor_store_default, useFetcher]);
_c4 = FieldDialog;
let _c4;
$RefreshReg$(_c4, "FieldDialog");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

export { FieldType, FieldDialog };
//# sourceMappingURL=/build/_shared/chunk-KLDRL4B6.js.map
