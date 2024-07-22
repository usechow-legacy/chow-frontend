import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import {
  HiExclamationTriangle,
  HiOutlineArrowsRightLeft,
  HiOutlineAtSymbol,
  HiOutlineBars3BottomLeft,
  HiOutlineCalculator,
  HiOutlineCalendar,
  HiOutlineDocumentText,
  HiOutlineLockClosed,
  HiOutlinePhoto,
} from "/build/_shared/chunk-HNJHG76H.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";

// app/data/fields.data.tsx
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/data/fields.data.tsx",
  );
  import.meta.hot.lastModified = "1709204364036.9216";
}
const getFieldType = ({ type, size = 16 }) => {
  switch (type) {
    case 0 /* TEXT */:
      return {
        id: 0 /* TEXT */,
        label: "Testo semplice",
        icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          HiOutlineDocumentText,
          { size },
          void 0,
          false,
          {
            fileName: "app/data/fields.data.tsx",
            lineNumber: 49,
            columnNumber: 15,
          },
          this,
        ),
      };
    case 1 /* FORMATTED_TEXT */:
      return {
        id: 1 /* FORMATTED_TEXT */,
        label: "Testo formattato",
        icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          HiOutlineBars3BottomLeft,
          { size },
          void 0,
          false,
          {
            fileName: "app/data/fields.data.tsx",
            lineNumber: 55,
            columnNumber: 15,
          },
          this,
        ),
      };
    case 2 /* EMAIL */:
      return {
        id: 2 /* EMAIL */,
        label: "Indirizzo email",
        icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          HiOutlineAtSymbol,
          { size },
          void 0,
          false,
          {
            fileName: "app/data/fields.data.tsx",
            lineNumber: 61,
            columnNumber: 15,
          },
          this,
        ),
      };
    case 3 /* HIDDEN_TEXT */:
      return {
        id: 3 /* HIDDEN_TEXT */,
        label: "Testo nascosto",
        icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          HiOutlineLockClosed,
          { size },
          void 0,
          false,
          {
            fileName: "app/data/fields.data.tsx",
            lineNumber: 67,
            columnNumber: 15,
          },
          this,
        ),
      };
    case 4 /* NUMBER */:
      return {
        id: 4 /* NUMBER */,
        label: "Numero",
        icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          HiOutlineCalculator,
          { size },
          void 0,
          false,
          {
            fileName: "app/data/fields.data.tsx",
            lineNumber: 73,
            columnNumber: 15,
          },
          this,
        ),
      };
    case 8 /* DECIMAL_NUMBER */:
      return {
        id: 8 /* DECIMAL_NUMBER */,
        label: "Numero decimale",
        icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          HiOutlineCalculator,
          { size },
          void 0,
          false,
          {
            fileName: "app/data/fields.data.tsx",
            lineNumber: 79,
            columnNumber: 15,
          },
          this,
        ),
      };
    case 5 /* DATE */:
      return {
        id: 5 /* DATE */,
        label: "Data",
        icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          HiOutlineCalendar,
          { size },
          void 0,
          false,
          {
            fileName: "app/data/fields.data.tsx",
            lineNumber: 85,
            columnNumber: 15,
          },
          this,
        ),
      };
    case 6 /* MEDIA */:
      return {
        id: 6 /* MEDIA */,
        label: "Media",
        icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          HiOutlinePhoto,
          { size },
          void 0,
          false,
          {
            fileName: "app/data/fields.data.tsx",
            lineNumber: 91,
            columnNumber: 15,
          },
          this,
        ),
      };
    case 7 /* RELATION */:
      return {
        id: 7 /* RELATION */,
        label: "Relazione",
        icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          HiOutlineArrowsRightLeft,
          { size },
          void 0,
          false,
          {
            fileName: "app/data/fields.data.tsx",
            lineNumber: 97,
            columnNumber: 15,
          },
          this,
        ),
      };
    default:
      return {
        id: -1,
        label: "Field type not found",
        icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          HiExclamationTriangle,
          { size: 32 },
          void 0,
          false,
          {
            fileName: "app/data/fields.data.tsx",
            lineNumber: 104,
            columnNumber: 15,
          },
          this,
        ),
      };
  }
};
const getAllFieldTypes = ({ size = 16 }) => {
  return [
    getFieldType({ type: 0 /* TEXT */, size }),
    getFieldType({ type: 1 /* FORMATTED_TEXT */, size }),
    getFieldType({ type: 2 /* EMAIL */, size }),
    getFieldType({ type: 3 /* HIDDEN_TEXT */, size }),
    getFieldType({ type: 4 /* NUMBER */, size }),
    getFieldType({ type: 5 /* DATE */, size }),
    getFieldType({ type: 6 /* MEDIA */, size }),
    getFieldType({ type: 7 /* RELATION */, size }),
  ];
};

// app/constants/relationTypes.constants.ts
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/constants/relationTypes.constants.ts",
  );
  import.meta.hot.lastModified = "1709158991120.61";
}
const relationTypesConstants = [
  {
    id: 0,
    label: "1 x 1",
    value: "1x1" /* ONE_TO_ONE */,
  },
  {
    id: 1,
    label: "1 x N",
    value: "1xN" /* ONE_TO_MANY */,
  },
  {
    id: 2,
    label: "N x N",
    value: "NxN" /* MANY_TO_MANY */,
  },
];
const relationTypes_constants_default = relationTypesConstants;

export { getFieldType, getAllFieldTypes, relationTypes_constants_default };
//# sourceMappingURL=/build/_shared/chunk-73VVEJMQ.js.map
