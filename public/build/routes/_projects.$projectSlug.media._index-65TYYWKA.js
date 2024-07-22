import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { require_dayjs_min } from "/build/_shared/chunk-5SPJNKFU.js";
import { require_react } from "/build/_shared/chunk-BOXFZXVX.js";
import { TextArea } from "/build/_shared/chunk-E4GXXL6C.js";
import { require_node } from "/build/_shared/chunk-G7CHZRZX.js";
import "/build/_shared/chunk-GIAAE3CH.js";
import { HiTrash, HiXMark } from "/build/_shared/chunk-HNJHG76H.js";
import { Button, actions_constants_default } from "/build/_shared/chunk-JVB3PO4V.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import { inputMessage_default } from "/build/_shared/chunk-UPT2TWCH.js";
import "/build/_shared/chunk-UWV35TSL.js";
import { require_session } from "/build/_shared/chunk-V22J52NZ.js";
import { Dialog, Label } from "/build/_shared/chunk-WBSKMFFV.js";
import { media_store_default } from "/build/_shared/chunk-WN5UNEBM.js";
import { useFetcher, useLoaderData } from "/build/_shared/chunk-WQXRAIMQ.js";
import { Input } from "/build/_shared/chunk-X22ZLMVK.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";

// app/routes/_projects.$projectSlug.media._index.tsx
const import_node = __toESM(require_node(), 1);
const import_session = __toESM(require_session(), 1);

// app/components/media/mediaCard.tsx
const import_dayjs = __toESM(require_dayjs_min(), 1);

// node_modules/filesize/dist/filesize.esm.js
const ARRAY = "array";
const BIT = "bit";
const BITS = "bits";
const BYTE = "byte";
const BYTES = "bytes";
const EMPTY = "";
const EXPONENT = "exponent";
const FUNCTION = "function";
const IEC = "iec";
const INVALID_NUMBER = "Invalid number";
const INVALID_ROUND = "Invalid rounding method";
const JEDEC = "jedec";
const OBJECT = "object";
const PERIOD = ".";
const ROUND = "round";
const S = "s";
const SI = "si";
const SI_KBIT = "kbit";
const SI_KBYTE = "kB";
const SPACE = " ";
const STRING = "string";
const ZERO = "0";
const STRINGS = {
  symbol: {
    iec: {
      bits: ["bit", "Kibit", "Mibit", "Gibit", "Tibit", "Pibit", "Eibit", "Zibit", "Yibit"],
      bytes: ["B", "KiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"],
    },
    jedec: {
      bits: ["bit", "Kbit", "Mbit", "Gbit", "Tbit", "Pbit", "Ebit", "Zbit", "Ybit"],
      bytes: ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"],
    },
  },
  fullform: {
    iec: ["", "kibi", "mebi", "gibi", "tebi", "pebi", "exbi", "zebi", "yobi"],
    jedec: ["", "kilo", "mega", "giga", "tera", "peta", "exa", "zetta", "yotta"],
  },
};
function filesize(
  arg,
  {
    bits = false,
    pad = false,
    base = -1,
    round = 2,
    locale = EMPTY,
    localeOptions = {},
    separator = EMPTY,
    spacer = SPACE,
    symbols = {},
    standard = EMPTY,
    output = STRING,
    fullform = false,
    fullforms = [],
    exponent = -1,
    roundingMethod = ROUND,
    precision = 0,
  } = {},
) {
  let e = exponent;
  let num = Number(arg);
  const result = [];
  let val = 0;
  let u = EMPTY;
  if (standard === SI) {
    base = 10;
    standard = JEDEC;
  } else if (standard === IEC || standard === JEDEC) {
    base = 2;
  } else if (base === 2) {
    standard = IEC;
  } else {
    base = 10;
    standard = JEDEC;
  }
  const ceil = base === 10 ? 1e3 : 1024;
  const full = fullform === true;
  const neg = num < 0;
  const roundingFunc = Math[roundingMethod];
  if (typeof arg !== "bigint" && Number.isNaN(arg)) {
    throw new TypeError(INVALID_NUMBER);
  }
  if (typeof roundingFunc !== "function") {
    throw new TypeError(INVALID_ROUND);
  }
  if (neg) {
    num = -num;
  }
  if (e === -1 || Number.isNaN(e)) {
    e = Math.floor(Math.log(num) / Math.log(ceil));
    if (e < 0) {
      e = 0;
    }
  }
  if (e > 8) {
    if (precision > 0) {
      precision += 8 - e;
    }
    e = 8;
  }
  if (output === EXPONENT) {
    return e;
  }
  if (num === 0) {
    result[0] = 0;
    u = result[1] = STRINGS.symbol[standard][bits ? BITS : BYTES][e];
  } else {
    val = num / (base === 2 ? 2 ** (e * 10) : 1e3 ** e);
    if (bits) {
      val = val * 8;
      if (val >= ceil && e < 8) {
        val = val / ceil;
        e++;
      }
    }
    const p = 10 ** (e > 0 ? round : 0);
    result[0] = roundingFunc(val * p) / p;
    if (result[0] === ceil && e < 8 && exponent === -1) {
      result[0] = 1;
      e++;
    }
    u = result[1] =
      base === 10 && e === 1 ? (bits ? SI_KBIT : SI_KBYTE) : STRINGS.symbol[standard][bits ? BITS : BYTES][e];
  }
  if (neg) {
    result[0] = -result[0];
  }
  if (precision > 0) {
    result[0] = result[0].toPrecision(precision);
  }
  result[1] = symbols[result[1]] || result[1];
  if (locale === true) {
    result[0] = result[0].toLocaleString();
  } else if (locale.length > 0) {
    result[0] = result[0].toLocaleString(locale, localeOptions);
  } else if (separator.length > 0) {
    result[0] = result[0].toString().replace(PERIOD, separator);
  }
  if (pad && Number.isInteger(result[0]) === false && round > 0) {
    const x = separator || PERIOD;
    const tmp = result[0].toString().split(x);
    const s = tmp[1] || EMPTY;
    const l = s.length;
    const n = round - l;
    result[0] = `${tmp[0]}${x}${s.padEnd(l + n, ZERO)}`;
  }
  if (full) {
    result[1] = fullforms[e]
      ? fullforms[e]
      : STRINGS.fullform[standard][e] + (bits ? BIT : BYTE) + (result[0] === 1 ? EMPTY : S);
  }
  return output === ARRAY
    ? result
    : output === OBJECT
      ? {
          value: result[0],
          symbol: result[1],
          exponent: e,
          unit: u,
        }
      : result.join(spacer);
}

// app/components/media/mediaCard.tsx
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/media/mediaCard.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/media/mediaCard.tsx",
  );
  import.meta.hot.lastModified = "1709162866392.404";
}
function MediaCard({ media }) {
  _s();
  const { editMediaDialogState } = media_store_default((state) => state);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "div",
    {
      className:
        "group flex flex-col relative border border-gray-94 h-min rounded-lg overflow-clip cursor-pointer hover:bg-gray-94 transition-colors duration-200",
      onClick: () => {
        editMediaDialogState.setIsOpenAndMedia(true, media);
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "div",
          {
            className: "flex flex-row items-center justify-center w-full bg-gray-94",
            children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "img",
              { src: media.url, alt: media.description, className: "object-contain w-full aspect-video" },
              void 0,
              false,
              {
                fileName: "app/components/media/mediaCard.tsx",
                lineNumber: 47,
                columnNumber: 9,
              },
              this,
            ),
          },
          void 0,
          false,
          {
            fileName: "app/components/media/mediaCard.tsx",
            lineNumber: 46,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "div",
          {
            className: "flex flex-col space-y-1 p-4",
            children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                "h3",
                { className: "font-medium", children: media.name },
                void 0,
                false,
                {
                  fileName: "app/components/media/mediaCard.tsx",
                  lineNumber: 51,
                  columnNumber: 9,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                "div",
                {
                  className: "flex flex-row justify-between items-center",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                      "p",
                      {
                        className: "text-sm text-black text-opacity-70",
                        children: (0, import_dayjs.default)(media.created_at).format("DD MMM YYYY"),
                      },
                      void 0,
                      false,
                      {
                        fileName: "app/components/media/mediaCard.tsx",
                        lineNumber: 54,
                        columnNumber: 11,
                      },
                      this,
                    ),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                      "p",
                      { className: "text-sm", children: filesize(1584341) },
                      void 0,
                      false,
                      {
                        fileName: "app/components/media/mediaCard.tsx",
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
                  fileName: "app/components/media/mediaCard.tsx",
                  lineNumber: 53,
                  columnNumber: 9,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/components/media/mediaCard.tsx",
            lineNumber: 50,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "div",
          {
            className: `absolute top-2 left-2 ${"hidden group-hover:flex"}`,
            children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "div",
              {
                className: `flex flex-row items-center justify-center h-5 w-5 border border-black rounded-md transition-all duration-200 ${"bg-white"}`,
                onClick: (event) => {
                  event.stopPropagation();
                },
              },
              void 0,
              false,
              {
                fileName: "app/components/media/mediaCard.tsx",
                lineNumber: 63,
                columnNumber: 9,
              },
              this,
            ),
          },
          void 0,
          false,
          {
            fileName: "app/components/media/mediaCard.tsx",
            lineNumber: 62,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/components/media/mediaCard.tsx",
      lineNumber: 43,
      columnNumber: 10,
    },
    this,
  );
}
_s(MediaCard, "dUWC8tS5u3PmsZY4wT8/RlZLqvM=", false, () => [media_store_default]);
_c = MediaCard;
let _c;
$RefreshReg$(_c, "MediaCard");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/media/dialogs/add.media.tsx
const import_react2 = __toESM(require_react(), 1);
const import_jsx_dev_runtime2 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/media/dialogs/add.media.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s2 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/media/dialogs/add.media.tsx",
  );
  import.meta.hot.lastModified = "1709204364031.772";
}
function AddMediaDialog({ action }) {
  let _a;
  _s2();
  const { mediaDialogState } = media_store_default((state) => state);
  const fetcher = useFetcher();
  const [files, setFiles] = (0, import_react2.useState)();
  const [errors, setErrors] = (0, import_react2.useState)({
    generic: "",
  });
  const [formState, setFormState] = (0, import_react2.useState)({
    [actions_constants_default.ADD_MEDIA]: {
      isLoading: false,
    },
    [actions_constants_default.DELETE_MEDIA]: {
      isLoading: false,
    },
  });
  (0, import_react2.useEffect)(() => {
    if (fetcher.data) {
      if (fetcher.data.success) {
        mediaDialogState.setIsOpen(false);
        setFiles([]);
      } else {
        setErrors((currentState) => {
          let _a2;
          return {
            ...currentState,
            ...((_a2 = fetcher.data) == null ? void 0 : _a2.data),
          };
        });
      }
    }
    if (fetcher.state === "submitting") {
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
      setFormState((currentState) => ({
        ...currentState,
        [actions_constants_default.ADD_MEDIA]: {
          isLoading: false,
        },
        [actions_constants_default.DELETE_MEDIA]: {
          isLoading: false,
        },
      }));
    }
  }, [fetcher]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
    Dialog,
    {
      title: "I tuoi files",
      dialogState: mediaDialogState,
      onClose: () => {
        mediaDialogState.setIsOpen(false);
        setFiles([]);
      },
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
        fetcher.Form,
        {
          method: "post",
          encType: "multipart/form-data",
          className: "space-y-6",
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              "input",
              { type: "hidden", name: "action", value: action },
              void 0,
              false,
              {
                fileName: "app/components/media/dialogs/add.media.tsx",
                lineNumber: 88,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              "input",
              { type: "hidden", name: "name", value: files ? ((_a = files[0]) == null ? void 0 : _a.name) : "" },
              void 0,
              false,
              {
                fileName: "app/components/media/dialogs/add.media.tsx",
                lineNumber: 89,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              "div",
              {
                children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                  "div",
                  {
                    className:
                      "relative flex flex-col items-center justify-center mt-4 border rounded-lg border-black border-dashed h-48 w-512",
                    children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                      "div",
                      {
                        className: "flex flex-col items-center justify-center space-y-2",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                            "input",
                            {
                              name: "file",
                              id: "file",
                              type: "file",
                              className: "absolute inset-0 opacity-0 cursor-pointer",
                              onChange: (e) => {
                                setFiles(e.target.files ? Array.from(e.target.files) : []);
                              },
                            },
                            void 0,
                            false,
                            {
                              fileName: "app/components/media/dialogs/add.media.tsx",
                              lineNumber: 94,
                              columnNumber: 15,
                            },
                            this,
                          ),
                          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                            "div",
                            {
                              className: "flex flex-col items-center justify-center space-y-1",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                                  "p",
                                  {
                                    className: "text-black text-opacity-70",
                                    children: [
                                      /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                                        "span",
                                        {
                                          className: "text-black underline",
                                          children: "Clicca qui per caricare un file",
                                        },
                                        void 0,
                                        false,
                                        {
                                          fileName: "app/components/media/dialogs/add.media.tsx",
                                          lineNumber: 100,
                                          columnNumber: 19,
                                        },
                                        this,
                                      ),
                                      " ",
                                      "oppure trascinane uno",
                                    ],
                                  },
                                  void 0,
                                  true,
                                  {
                                    fileName: "app/components/media/dialogs/add.media.tsx",
                                    lineNumber: 99,
                                    columnNumber: 17,
                                  },
                                  this,
                                ),
                                /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                                  "p",
                                  {
                                    className: "text-black text-opacity-70 text-sm",
                                    children: "Massima dimensione del file 50 MB",
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName: "app/components/media/dialogs/add.media.tsx",
                                    lineNumber: 106,
                                    columnNumber: 17,
                                  },
                                  this,
                                ),
                              ],
                            },
                            void 0,
                            true,
                            {
                              fileName: "app/components/media/dialogs/add.media.tsx",
                              lineNumber: 98,
                              columnNumber: 15,
                            },
                            this,
                          ),
                        ],
                      },
                      void 0,
                      true,
                      {
                        fileName: "app/components/media/dialogs/add.media.tsx",
                        lineNumber: 93,
                        columnNumber: 13,
                      },
                      this,
                    ),
                  },
                  void 0,
                  false,
                  {
                    fileName: "app/components/media/dialogs/add.media.tsx",
                    lineNumber: 92,
                    columnNumber: 11,
                  },
                  this,
                ),
              },
              void 0,
              false,
              {
                fileName: "app/components/media/dialogs/add.media.tsx",
                lineNumber: 91,
                columnNumber: 9,
              },
              this,
            ),
            files &&
              /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                "div",
                {
                  className: "space-y-4",
                  children: Array.from(files).map((file) =>
                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                      "div",
                      {
                        className: "w-full border border-gray-84 p-4 rounded-lg flex flex-col space-y-4",
                        children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                          "div",
                          {
                            className: "flex flex-row space-x-2 justify-between w-full",
                            children: [
                              /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                                "div",
                                {
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                                      "p",
                                      {
                                        className: "text-black text-opacity-70 text-sm font-medium",
                                        children: file.name,
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName: "app/components/media/dialogs/add.media.tsx",
                                        lineNumber: 118,
                                        columnNumber: 21,
                                      },
                                      this,
                                    ),
                                    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                                      "p",
                                      {
                                        className: "text-xs text-black text-opacity-70",
                                        children: filesize(file.size),
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName: "app/components/media/dialogs/add.media.tsx",
                                        lineNumber: 122,
                                        columnNumber: 21,
                                      },
                                      this,
                                    ),
                                  ],
                                },
                                void 0,
                                true,
                                {
                                  fileName: "app/components/media/dialogs/add.media.tsx",
                                  lineNumber: 117,
                                  columnNumber: 19,
                                },
                                this,
                              ),
                              /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                                HiXMark,
                                {
                                  size: 16,
                                  className: "cursor-pointer stroke-1",
                                  onClick: () => {
                                    setFiles((currentState) =>
                                      currentState == null ? void 0 : currentState.filter((f) => f.name !== file.name),
                                    );
                                  },
                                },
                                void 0,
                                false,
                                {
                                  fileName: "app/components/media/dialogs/add.media.tsx",
                                  lineNumber: 127,
                                  columnNumber: 19,
                                },
                                this,
                              ),
                            ],
                          },
                          void 0,
                          true,
                          {
                            fileName: "app/components/media/dialogs/add.media.tsx",
                            lineNumber: 116,
                            columnNumber: 17,
                          },
                          this,
                        ),
                      },
                      file.name,
                      false,
                      {
                        fileName: "app/components/media/dialogs/add.media.tsx",
                        lineNumber: 115,
                        columnNumber: 44,
                      },
                      this,
                    ),
                  ),
                },
                void 0,
                false,
                {
                  fileName: "app/components/media/dialogs/add.media.tsx",
                  lineNumber: 114,
                  columnNumber: 19,
                },
                this,
              ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              inputMessage_default,
              { error: errors.generic, type: "error" },
              void 0,
              false,
              {
                fileName: "app/components/media/dialogs/add.media.tsx",
                lineNumber: 134,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              "div",
              {
                className: "flex flex-row justify-end space-x-4",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                    Button,
                    {
                      variant: "secondary",
                      type: "button",
                      onClick: () => {
                        mediaDialogState.setIsOpen(false);
                        setFiles([]);
                      },
                      children: "Annulla",
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/media/dialogs/add.media.tsx",
                      lineNumber: 137,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                    Button,
                    {
                      type: "submit",
                      loading: formState[actions_constants_default.ADD_MEDIA].isLoading,
                      children: "Carica file",
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/media/dialogs/add.media.tsx",
                      lineNumber: 144,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/media/dialogs/add.media.tsx",
                lineNumber: 136,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/media/dialogs/add.media.tsx",
          lineNumber: 87,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/media/dialogs/add.media.tsx",
      lineNumber: 83,
      columnNumber: 10,
    },
    this,
  );
}
_s2(AddMediaDialog, "6NXVQorgbJ/r2QNg9tMDWVyNMvk=", false, () => [media_store_default, useFetcher]);
_c2 = AddMediaDialog;
let _c2;
$RefreshReg$(_c2, "AddMediaDialog");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/components/media/dialogs/edit.media.tsx
const import_react4 = __toESM(require_react(), 1);
const import_jsx_dev_runtime3 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/media/dialogs/edit.media.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s3 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/media/dialogs/edit.media.tsx",
  );
  import.meta.hot.lastModified = "1707482591337.6077";
}
function EditMediaDialog() {
  let _a;
  let _b;
  let _c5;
  let _d;
  _s3();
  const { editMediaDialogState } = media_store_default((state) => state);
  const fetcher = useFetcher();
  const [values, setValues] = (0, import_react4.useState)({
    name: "",
    description: "",
  });
  const [errors, setErrors] = (0, import_react4.useState)({
    name: "",
    description: "",
    generic: "",
  });
  const [formState, setFormState] = (0, import_react4.useState)({
    [actions_constants_default.EDIT_MEDIA]: {
      isLoading: false,
    },
    [actions_constants_default.DELETE_MEDIA]: {
      isLoading: false,
    },
  });
  (0, import_react4.useEffect)(() => {
    let _a2;
    let _b2;
    setValues({
      name: ((_a2 = editMediaDialogState.media) == null ? void 0 : _a2.name) || "",
      description: ((_b2 = editMediaDialogState.media) == null ? void 0 : _b2.description) || "",
    });
  }, [editMediaDialogState.media]);
  (0, import_react4.useEffect)(() => {
    setErrors({
      name: "",
      description: "",
      generic: "",
    });
    if (fetcher.data) {
      const data = fetcher.data;
      if (data && fetcher.state === "idle") {
        if (data.success) {
          editMediaDialogState.setIsOpenAndMedia(false, void 0);
        } else {
          setErrors({
            ...errors,
            ...data.data,
          });
        }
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
        [actions_constants_default.EDIT_MEDIA]: {
          isLoading: false,
        },
        [actions_constants_default.DELETE_MEDIA]: {
          isLoading: false,
        },
      });
    }
  }, [fetcher]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
    Dialog,
    {
      title: "Modifica il file",
      dialogState: editMediaDialogState,
      onClose: () => {
        editMediaDialogState.setIsOpenAndMedia(false, void 0);
        setValues({
          name: "",
          description: "",
        });
        setErrors({
          name: "",
          description: "",
          generic: "",
        });
      },
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
        fetcher.Form,
        {
          method: "post",
          encType: "multipart/form-data",
          className: "flex flex-col space-y-6",
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              "input",
              { type: "hidden", name: "id", value: (_a = editMediaDialogState.media) == null ? void 0 : _a.id },
              void 0,
              false,
              {
                fileName: "app/components/media/dialogs/edit.media.tsx",
                lineNumber: 112,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              "div",
              {
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    Label,
                    { children: "File" },
                    void 0,
                    false,
                    {
                      fileName: "app/components/media/dialogs/edit.media.tsx",
                      lineNumber: 115,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    "img",
                    {
                      src: (_b = editMediaDialogState.media) == null ? void 0 : _b.url,
                      alt: (_c5 = editMediaDialogState.media) == null ? void 0 : _c5.name,
                      className: "w-528 h-48 borber border-gray-84 rounded-lg object-contain bg-gray-94",
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/media/dialogs/edit.media.tsx",
                      lineNumber: 117,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/media/dialogs/edit.media.tsx",
                lineNumber: 114,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              "div",
              {
                className: "flex flex-row space-x-4",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    "div",
                    {
                      className: "w-64",
                      children: /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                        Input,
                        {
                          label: "Nome",
                          name: "name",
                          type: "text",
                          placeholder: "Nome del file",
                          value: values.name,
                          error: errors.name,
                          setValue: (value) =>
                            setValues({
                              ...values,
                              name: value,
                            }),
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/components/media/dialogs/edit.media.tsx",
                          lineNumber: 122,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/media/dialogs/edit.media.tsx",
                      lineNumber: 121,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    "div",
                    {
                      className: "w-64",
                      children: /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                        Input,
                        {
                          label: "Identificatore",
                          name: "resource_name",
                          type: "text",
                          placeholder: "Nome del file",
                          disabled: true,
                          value: ((_d = editMediaDialogState.media) == null ? void 0 : _d.resource_name) || "",
                          setValue: (value) =>
                            setValues({
                              ...values,
                              name: value,
                            }),
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/components/media/dialogs/edit.media.tsx",
                          lineNumber: 129,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/media/dialogs/edit.media.tsx",
                      lineNumber: 128,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/media/dialogs/edit.media.tsx",
                lineNumber: 120,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
              "div",
              {
                className: "flex flex-col space-y-2",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    TextArea,
                    {
                      name: "description",
                      label: "Descrizione",
                      placeholder: "Descrizione del campo",
                      value: values.description,
                      setValue: (value) => {
                        setValues({
                          ...values,
                          description: value,
                        });
                      },
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/media/dialogs/edit.media.tsx",
                      lineNumber: 137,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    inputMessage_default,
                    { error: errors.description || errors.generic, type: "error" },
                    void 0,
                    false,
                    {
                      fileName: "app/components/media/dialogs/edit.media.tsx",
                      lineNumber: 144,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/media/dialogs/edit.media.tsx",
                lineNumber: 136,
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
                    Button,
                    {
                      variant: "error",
                      type: "submit",
                      name: "action",
                      value: actions_constants_default.DELETE_MEDIA,
                      loading: formState[actions_constants_default.DELETE_MEDIA].isLoading,
                      children: "Elimina",
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/media/dialogs/edit.media.tsx",
                      lineNumber: 148,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(
                    Button,
                    {
                      type: "submit",
                      name: "action",
                      value: actions_constants_default.EDIT_MEDIA,
                      loading: formState[actions_constants_default.EDIT_MEDIA].isLoading,
                      children: "Salva",
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/media/dialogs/edit.media.tsx",
                      lineNumber: 152,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/media/dialogs/edit.media.tsx",
                lineNumber: 147,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/media/dialogs/edit.media.tsx",
          lineNumber: 111,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/media/dialogs/edit.media.tsx",
      lineNumber: 99,
      columnNumber: 10,
    },
    this,
  );
}
_s3(EditMediaDialog, "U14RYES9Y3H15qH1TP4zZqd9bpM=", false, () => [media_store_default, useFetcher]);
_c3 = EditMediaDialog;
let _c3;
$RefreshReg$(_c3, "EditMediaDialog");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/routes/_projects.$projectSlug.media._index.tsx
const import_jsx_dev_runtime4 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/routes/_projects.$projectSlug.media._index.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s4 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/routes/_projects.$projectSlug.media._index.tsx",
  );
  import.meta.hot.lastModified = "1709204364037.2642";
}
function Media() {
  _s4();
  const { media } = useLoaderData();
  const { mediaDialogState } = media_store_default((state) => state);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
    "div",
    {
      className: "flex flex-col w-full h-full",
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
          "div",
          {
            className: "flex flex-row items-center justify-between px-8 py-6",
            children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                "h3",
                { className: "font-semibold leading-none text-black", children: "I tuoi files" },
                void 0,
                false,
                {
                  fileName: "app/routes/_projects.$projectSlug.media._index.tsx",
                  lineNumber: 101,
                  columnNumber: 9,
                },
                this,
              ),
              /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                "div",
                {
                  className: "flex flex-row space-x-4 justify-center items-center",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                      "div",
                      {
                        className: "p-2 hover:bg-gray-94 rounded-lg transition-colors duration-200 cursor-pointer",
                        children: /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                          HiTrash,
                          { size: 22 },
                          void 0,
                          false,
                          {
                            fileName: "app/routes/_projects.$projectSlug.media._index.tsx",
                            lineNumber: 105,
                            columnNumber: 13,
                          },
                          this,
                        ),
                      },
                      void 0,
                      false,
                      {
                        fileName: "app/routes/_projects.$projectSlug.media._index.tsx",
                        lineNumber: 104,
                        columnNumber: 11,
                      },
                      this,
                    ),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                      Button,
                      {
                        onClick: () => mediaDialogState.setIsOpen(true),
                        children: /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                          "span",
                          { className: "text-sm", children: "Carica un file" },
                          void 0,
                          false,
                          {
                            fileName: "app/routes/_projects.$projectSlug.media._index.tsx",
                            lineNumber: 109,
                            columnNumber: 13,
                          },
                          this,
                        ),
                      },
                      void 0,
                      false,
                      {
                        fileName: "app/routes/_projects.$projectSlug.media._index.tsx",
                        lineNumber: 108,
                        columnNumber: 11,
                      },
                      this,
                    ),
                  ],
                },
                void 0,
                true,
                {
                  fileName: "app/routes/_projects.$projectSlug.media._index.tsx",
                  lineNumber: 103,
                  columnNumber: 9,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/routes/_projects.$projectSlug.media._index.tsx",
            lineNumber: 100,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
          "div",
          {
            className: "flex flex-row w-full px-8 pb-8 h-full",
            children:
              media.length === 0
                ? /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                    "div",
                    {
                      className: "flex w-full h-full items-center justify-center",
                      children: "Non \xE8 stato caricato nessun file.",
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/_projects.$projectSlug.media._index.tsx",
                      lineNumber: 114,
                      columnNumber: 31,
                    },
                    this,
                  )
                : /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                    "div",
                    {
                      className: "grid w-full grid-cols-4 gap-4",
                      children: media.map((m) =>
                        /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
                          MediaCard,
                          { media: m },
                          m.id,
                          false,
                          {
                            fileName: "app/routes/_projects.$projectSlug.media._index.tsx",
                            lineNumber: 117,
                            columnNumber: 29,
                          },
                          this,
                        ),
                      ),
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/_projects.$projectSlug.media._index.tsx",
                      lineNumber: 116,
                      columnNumber: 20,
                    },
                    this,
                  ),
          },
          void 0,
          false,
          {
            fileName: "app/routes/_projects.$projectSlug.media._index.tsx",
            lineNumber: 113,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
          AddMediaDialog,
          { action: actions_constants_default.ADD_MEDIA },
          void 0,
          false,
          {
            fileName: "app/routes/_projects.$projectSlug.media._index.tsx",
            lineNumber: 121,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
          EditMediaDialog,
          {},
          void 0,
          false,
          {
            fileName: "app/routes/_projects.$projectSlug.media._index.tsx",
            lineNumber: 122,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/routes/_projects.$projectSlug.media._index.tsx",
      lineNumber: 99,
      columnNumber: 10,
    },
    this,
  );
}
_s4(Media, "3JL1XiNXSmNFDsr/8d6a5PoPnPA=", false, () => [useLoaderData, media_store_default]);
_c4 = Media;
let _c4;
$RefreshReg$(_c4, "Media");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export { Media as default };
/*! Bundled license information:

filesize/dist/filesize.esm.js:
  (**
   * filesize
   *
   * @copyright 2023 Jason Mulligan <jason.mulligan@avoidwork.com>
   * @license BSD-3-Clause
   * @version 10.1.0
   *)
*/
//# sourceMappingURL=/build/routes/_projects.$projectSlug.media._index-65TYYWKA.js.map
