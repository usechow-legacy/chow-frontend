import "/build/_shared/chunk-2L6JJF5I.js";
import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { Input } from "/build/_shared/chunk-BIPEONUF.js";
import "/build/_shared/chunk-BOXFZXVX.js";
import { require_node } from "/build/_shared/chunk-G7CHZRZX.js";
import "/build/_shared/chunk-GIAAE3CH.js";
import { HiArrowLeft, HiOutlineEnvelopeOpen } from "/build/_shared/chunk-HNJHG76H.js";
import { Button } from "/build/_shared/chunk-JVB3PO4V.js";
import { routes } from "/build/_shared/chunk-LLYFTH6F.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import "/build/_shared/chunk-UPT2TWCH.js";
import "/build/_shared/chunk-UWV35TSL.js";
import { require_session } from "/build/_shared/chunk-V22J52NZ.js";
import { Form, useActionData, useLoaderData, useNavigation } from "/build/_shared/chunk-WQXRAIMQ.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";
import { logo_default } from "/build/_shared/chunk-YWNQ6CTK.js";
import "/build/_shared/chunk-Z7H33W4S.js";

// app/routes/auth.send-verification-email.tsx
const import_node = __toESM(require_node(), 1);
const import_session = __toESM(require_session(), 1);
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/routes/auth.send-verification-email.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/routes/auth.send-verification-email.tsx",
  );
  import.meta.hot.lastModified = "1709204364038.594";
}
const meta = () => [
  {
    title: "Verifica il tuo account | Chow",
  },
];
function SendVerifyEmail() {
  let _a;
  _s();
  const loaderData = useLoaderData();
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
                    fileName: "app/routes/auth.send-verification-email.tsx",
                    lineNumber: 83,
                    columnNumber: 11,
                  },
                  this,
                ),
              },
              void 0,
              false,
              {
                fileName: "app/routes/auth.send-verification-email.tsx",
                lineNumber: 82,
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
                    { className: "text-3xl font-bold text-center", children: "Verifica il tuo account" },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.send-verification-email.tsx",
                      lineNumber: 86,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "p",
                    {
                      className: "text-sm text-center text-gray-40",
                      children:
                        "Per poter accedere a Chow \xE8 necessario verificare il tuo indirizzo email, cos\xEC da poterti contattare in futuro.",
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.send-verification-email.tsx",
                      lineNumber: 89,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/routes/auth.send-verification-email.tsx",
                lineNumber: 85,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              Form,
              {
                method: "POST",
                className: "flex flex-col",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "input",
                    { type: "hidden", name: "redirectTo", value: loaderData.redirectTo },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.send-verification-email.tsx",
                      lineNumber: 95,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "fieldset",
                    {
                      disabled: loading,
                      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                        Input,
                        {
                          name: "email",
                          type: "email",
                          label: "Email",
                          placeholder: "mario.rossi@email.com",
                          defaultValue:
                            (_a = actionData == null ? void 0 : actionData.fields) == null ? void 0 : _a.email,
                          icon: HiOutlineEnvelopeOpen,
                          error: actionData == null ? void 0 : actionData.formError,
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/routes/auth.send-verification-email.tsx",
                          lineNumber: 97,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.send-verification-email.tsx",
                      lineNumber: 96,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "div",
                    { className: "h-4" },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.send-verification-email.tsx",
                      lineNumber: 100,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    Button,
                    { type: "submit", loading, children: "Invia email" },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.send-verification-email.tsx",
                      lineNumber: 101,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/routes/auth.send-verification-email.tsx",
                lineNumber: 94,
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
                      fileName: "app/routes/auth.send-verification-email.tsx",
                      lineNumber: 107,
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
                      fileName: "app/routes/auth.send-verification-email.tsx",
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
                fileName: "app/routes/auth.send-verification-email.tsx",
                lineNumber: 106,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/routes/auth.send-verification-email.tsx",
          lineNumber: 81,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/routes/auth.send-verification-email.tsx",
      lineNumber: 80,
      columnNumber: 10,
    },
    this,
  );
}
_s(SendVerifyEmail, "qmQzF1BYq6rTnaatOhyEazTX2JQ=", false, () => [useLoaderData, useActionData, useNavigation]);
_c = SendVerifyEmail;
let _c;
$RefreshReg$(_c, "SendVerifyEmail");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export { SendVerifyEmail as default, meta };
//# sourceMappingURL=/build/routes/auth.send-verification-email-7LSB5TO3.js.map
