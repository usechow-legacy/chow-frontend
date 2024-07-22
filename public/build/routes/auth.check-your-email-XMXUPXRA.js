import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import "/build/_shared/chunk-BOXFZXVX.js";
import { require_node } from "/build/_shared/chunk-G7CHZRZX.js";
import "/build/_shared/chunk-GIAAE3CH.js";
import { HiArrowLeft } from "/build/_shared/chunk-HNJHG76H.js";
import { Button } from "/build/_shared/chunk-JVB3PO4V.js";
import { routes } from "/build/_shared/chunk-LLYFTH6F.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import { inputMessage_default } from "/build/_shared/chunk-UPT2TWCH.js";
import "/build/_shared/chunk-UWV35TSL.js";
import { require_session } from "/build/_shared/chunk-V22J52NZ.js";
import { Form, useActionData, useLoaderData, useNavigation } from "/build/_shared/chunk-WQXRAIMQ.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";
import { logo_default } from "/build/_shared/chunk-YWNQ6CTK.js";

// app/routes/auth.check-your-email.tsx
const import_node = __toESM(require_node(), 1);
const import_session = __toESM(require_session(), 1);
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/routes/auth.check-your-email.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/routes/auth.check-your-email.tsx",
  );
  import.meta.hot.lastModified = "1709204364037.4868";
}
const meta = () => [
  {
    title: "Controlla la tua email | Chow",
  },
];
function CheckYourEmail() {
  _s();
  const { email } = useLoaderData();
  const actionData = useActionData();
  const navigation = useNavigation();
  const loading = navigation.state === "submitting";
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "div",
    {
      className: "flex items-center justify-center w-full h-full",
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
        "div",
        {
          className: "flex flex-col w-full px-8 py-8 space-y-8 sm:w-2/3 lg:w-2/5 xl:w-2/5 2xl:w-2/5",
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "div",
              {
                className: "flex justify-center w-full",
                children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                  logo_default,
                  { size: "xl" },
                  void 0,
                  false,
                  {
                    fileName: "app/routes/auth.check-your-email.tsx",
                    lineNumber: 79,
                    columnNumber: 11,
                  },
                  this,
                ),
              },
              void 0,
              false,
              {
                fileName: "app/routes/auth.check-your-email.tsx",
                lineNumber: 78,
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
                    "h1",
                    { className: "text-3xl font-bold text-center", children: "Controlla la tua email" },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.check-your-email.tsx",
                      lineNumber: 82,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "p",
                    {
                      className: "text-sm text-center text-gray-40",
                      children: [
                        "Abbiamo inviato una email all\u2019indirizzo",
                        " ",
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                          "span",
                          { className: "font-semibold text-black", children: email },
                          void 0,
                          false,
                          {
                            fileName: "app/routes/auth.check-your-email.tsx",
                            lineNumber: 87,
                            columnNumber: 13,
                          },
                          this,
                        ),
                        ", segui le istruzioni ed ottieni una nuova password!",
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "app/routes/auth.check-your-email.tsx",
                      lineNumber: 85,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/routes/auth.check-your-email.tsx",
                lineNumber: 81,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              Form,
              {
                method: "POST",
                className: "flex flex-col text-center",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "input",
                    { type: "hidden", name: "email", value: email },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.check-your-email.tsx",
                      lineNumber: 92,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    inputMessage_default,
                    { error: actionData == null ? void 0 : actionData.formError, type: "error" },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.check-your-email.tsx",
                      lineNumber: 94,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    inputMessage_default,
                    { error: actionData == null ? void 0 : actionData.successMessage, type: "info" },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.check-your-email.tsx",
                      lineNumber: 95,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  actionData &&
                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                      "div",
                      { className: "h-4" },
                      void 0,
                      false,
                      {
                        fileName: "app/routes/auth.check-your-email.tsx",
                        lineNumber: 97,
                        columnNumber: 26,
                      },
                      this,
                    ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    Button,
                    { type: "submit", loading, children: "Reinvia email" },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.check-your-email.tsx",
                      lineNumber: 99,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/routes/auth.check-your-email.tsx",
                lineNumber: 91,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "a",
              {
                href: routes.auth.login,
                className:
                  "flex flex-row items-center justify-center space-x-2 text-sm transition-colors text-gray-40 hover:text-black",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    HiArrowLeft,
                    {},
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.check-your-email.tsx",
                      lineNumber: 105,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "p",
                    { children: "Torna al login" },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.check-your-email.tsx",
                      lineNumber: 106,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/routes/auth.check-your-email.tsx",
                lineNumber: 104,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/routes/auth.check-your-email.tsx",
          lineNumber: 77,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/routes/auth.check-your-email.tsx",
      lineNumber: 76,
      columnNumber: 10,
    },
    this,
  );
}
_s(CheckYourEmail, "E5suXP09x6DADW+SODACT3NBqHA=", false, () => [useLoaderData, useActionData, useNavigation]);
_c = CheckYourEmail;
let _c;
$RefreshReg$(_c, "CheckYourEmail");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export { CheckYourEmail as default, meta };
//# sourceMappingURL=/build/routes/auth.check-your-email-XMXUPXRA.js.map
