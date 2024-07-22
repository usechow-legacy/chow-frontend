import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { require_react } from "/build/_shared/chunk-BOXFZXVX.js";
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
import { require_lodash } from "/build/_shared/chunk-Z7H33W4S.js";

// app/routes/auth.verify-account.tsx
const import_node = __toESM(require_node(), 1);
const import_lodash = __toESM(require_lodash(), 1);

// app/components/ui/otp/OTPInput.tsx
const import_react = __toESM(require_react(), 1);
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/ui/otp/OTPInput.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/ui/otp/OTPInput.tsx",
  );
  import.meta.hot.lastModified = "1709203020625.1306";
}
function OTPInput() {
  _s();
  const [otp, setOtp] = (0, import_react.useState)(new Array(6).fill(""));
  const handleChange = (element, index) => {
    let _a;
    if (Number.isNaN(Number(element.value))) return false;
    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
    if (element.value) {
      if (element.nextSibling) {
        (_a = element.nextSibling) == null ? void 0 : _a.focus();
      }
    }
  };
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "div",
    {
      className: "flex flex-row items-center justify-center w-full space-x-2",
      children: otp.map((_2, index) =>
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "input",
          {
            autoComplete: "off",
            placeholder: "0",
            className:
              "flex items-center justify-center h-16 text-xl font-semibold text-center text-black border rounded-sm placeholder:text-gray-84 w-14 border-gray-94 focus:outline-none focus:border-gray-100",
            type: "tel",
            name: `otp_${index}`,
            id: `otp_${index}`,
            value: otp[index],
            maxLength: 1,
            onChange: (e) => handleChange(e.target, index),
            onFocus: (e) => e.target.select(),
          },
          index,
          false,
          {
            fileName: "app/components/ui/otp/OTPInput.tsx",
            lineNumber: 36,
            columnNumber: 30,
          },
          this,
        ),
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/ui/otp/OTPInput.tsx",
      lineNumber: 35,
      columnNumber: 10,
    },
    this,
  );
}
_s(OTPInput, "bdPUbZDw4X6Zj5qV173yej/MvJ4=");
_c = OTPInput;
let _c;
$RefreshReg$(_c, "OTPInput");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/routes/auth.verify-account.tsx
const import_session = __toESM(require_session(), 1);
const import_jsx_dev_runtime2 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/routes/auth.verify-account.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s2 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/routes/auth.verify-account.tsx",
  );
  import.meta.hot.lastModified = "1709204364040.9187";
}
const meta = () => [
  {
    title: "Verifica il tuo account | Chow",
  },
];
function VerifyAccount() {
  _s2();
  const loaderData = useLoaderData();
  const actionData = useActionData();
  const navigation = useNavigation();
  const loading = navigation.state === "submitting";
  return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
    "div",
    {
      className: "flex items-center justify-center w-full h-full",
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
        "div",
        {
          className: "flex flex-col w-full px-8 py-8 space-y-8 sm:w-2/3 lg:w-2/5 xl:w-2/5 2xl:w-2/5",
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              "div",
              {
                className: "flex justify-center w-full",
                children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                  logo_default,
                  { size: "xl" },
                  void 0,
                  false,
                  {
                    fileName: "app/routes/auth.verify-account.tsx",
                    lineNumber: 90,
                    columnNumber: 11,
                  },
                  this,
                ),
              },
              void 0,
              false,
              {
                fileName: "app/routes/auth.verify-account.tsx",
                lineNumber: 89,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              "div",
              {
                className: "space-y-4",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                    "h1",
                    { className: "text-3xl font-bold text-center", children: "Verifica il tuo account" },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.verify-account.tsx",
                      lineNumber: 93,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                    "p",
                    {
                      className: "text-sm text-center text-gray-40",
                      children: [
                        "Abbiamo inviato una email all\u2019indirizzo ",
                        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                          "span",
                          { className: "font-semibold text-black", children: loaderData.email },
                          void 0,
                          false,
                          {
                            fileName: "app/routes/auth.verify-account.tsx",
                            lineNumber: 95,
                            columnNumber: 53,
                          },
                          this,
                        ),
                        ", segui le istruzioni e verifica il tuo account!",
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "app/routes/auth.verify-account.tsx",
                      lineNumber: 94,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/routes/auth.verify-account.tsx",
                lineNumber: 92,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              Form,
              {
                method: "POST",
                className: "flex flex-col",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                    "input",
                    { type: "hidden", name: "email", value: loaderData.email },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.verify-account.tsx",
                      lineNumber: 100,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                    "input",
                    { type: "hidden", name: "redirectTo", value: loaderData.redirectTo },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.verify-account.tsx",
                      lineNumber: 101,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                    "fieldset",
                    {
                      disabled: loading,
                      className: "space-y-2",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                          OTPInput,
                          {},
                          void 0,
                          false,
                          {
                            fileName: "app/routes/auth.verify-account.tsx",
                            lineNumber: 103,
                            columnNumber: 13,
                          },
                          this,
                        ),
                        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                          "div",
                          {
                            className: "flex justify-center w-full",
                            children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                              inputMessage_default,
                              { type: "error", error: actionData == null ? void 0 : actionData.formError },
                              void 0,
                              false,
                              {
                                fileName: "app/routes/auth.verify-account.tsx",
                                lineNumber: 105,
                                columnNumber: 15,
                              },
                              this,
                            ),
                          },
                          void 0,
                          false,
                          {
                            fileName: "app/routes/auth.verify-account.tsx",
                            lineNumber: 104,
                            columnNumber: 13,
                          },
                          this,
                        ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "app/routes/auth.verify-account.tsx",
                      lineNumber: 102,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                    "div",
                    { className: "h-4" },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.verify-account.tsx",
                      lineNumber: 109,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                    Button,
                    { type: "submit", loading, children: "Verifica" },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.verify-account.tsx",
                      lineNumber: 110,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/routes/auth.verify-account.tsx",
                lineNumber: 99,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              "a",
              {
                href: routes.auth.login,
                className:
                  "flex flex-row items-center justify-center space-x-2 text-sm transition-colors text-gray-40 hover:text-black",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                    HiArrowLeft,
                    {},
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.verify-account.tsx",
                      lineNumber: 116,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                    "p",
                    { children: "Torna al login" },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.verify-account.tsx",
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
                fileName: "app/routes/auth.verify-account.tsx",
                lineNumber: 115,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/routes/auth.verify-account.tsx",
          lineNumber: 88,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/routes/auth.verify-account.tsx",
      lineNumber: 87,
      columnNumber: 10,
    },
    this,
  );
}
_s2(VerifyAccount, "qmQzF1BYq6rTnaatOhyEazTX2JQ=", false, () => [useLoaderData, useActionData, useNavigation]);
_c2 = VerifyAccount;
let _c2;
$RefreshReg$(_c2, "VerifyAccount");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export { VerifyAccount as default, meta };
//# sourceMappingURL=/build/routes/auth.verify-account-VKFEUOPG.js.map
