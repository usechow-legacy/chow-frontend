import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { Input } from "/build/_shared/chunk-BIPEONUF.js";
import "/build/_shared/chunk-BOXFZXVX.js";
import { require_node } from "/build/_shared/chunk-G7CHZRZX.js";
import "/build/_shared/chunk-GIAAE3CH.js";
import { HiArrowLeft, HiOutlineLockClosed } from "/build/_shared/chunk-HNJHG76H.js";
import { Button } from "/build/_shared/chunk-JVB3PO4V.js";
import { routes } from "/build/_shared/chunk-LLYFTH6F.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import { inputMessage_default } from "/build/_shared/chunk-UPT2TWCH.js";
import "/build/_shared/chunk-UWV35TSL.js";
import { require_session } from "/build/_shared/chunk-V22J52NZ.js";
import { Form, useActionData, useLoaderData, useNavigation } from "/build/_shared/chunk-WQXRAIMQ.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";
import { logo_default } from "/build/_shared/chunk-YWNQ6CTK.js";
import "/build/_shared/chunk-Z7H33W4S.js";

// app/routes/auth.reset-password.tsx
const import_node = __toESM(require_node(), 1);
const import_session = __toESM(require_session(), 1);
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/routes/auth.reset-password.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/routes/auth.reset-password.tsx",
  );
  import.meta.hot.lastModified = "1709204364038.3494";
}
const meta = () => [
  {
    title: "Crea una nuova password | Chow",
  },
];
function ResetPassword() {
  let _a;
  let _b;
  let _c2;
  let _d;
  _s();
  const laoderData = useLoaderData();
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
                    fileName: "app/routes/auth.reset-password.tsx",
                    lineNumber: 91,
                    columnNumber: 11,
                  },
                  this,
                ),
              },
              void 0,
              false,
              {
                fileName: "app/routes/auth.reset-password.tsx",
                lineNumber: 90,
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
                    { className: "text-3xl font-bold text-center", children: "Crea una nuova password" },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.reset-password.tsx",
                      lineNumber: 94,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "p",
                    {
                      className: "text-sm text-center text-gray-40",
                      children: "Inserisci una nuova password da utilizzare per il login.",
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.reset-password.tsx",
                      lineNumber: 97,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/routes/auth.reset-password.tsx",
                lineNumber: 93,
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
                    { type: "hidden", name: "code", value: laoderData.code },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.reset-password.tsx",
                      lineNumber: 102,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "fieldset",
                    {
                      disabled: loading,
                      className: "space-y-4",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                          Input,
                          {
                            name: "password",
                            type: "password",
                            label: "Password",
                            placeholder: "Password",
                            defaultValue:
                              (_a = actionData == null ? void 0 : actionData.fields) == null ? void 0 : _a.password,
                            icon: HiOutlineLockClosed,
                            error:
                              (_b = actionData == null ? void 0 : actionData.fieldErrors) == null
                                ? void 0
                                : _b.password,
                          },
                          void 0,
                          false,
                          {
                            fileName: "app/routes/auth.reset-password.tsx",
                            lineNumber: 104,
                            columnNumber: 13,
                          },
                          this,
                        ),
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                          Input,
                          {
                            name: "passwordConfirmation",
                            type: "password",
                            label: "Conferma password",
                            placeholder: "Conferma password",
                            defaultValue:
                              (_c2 = actionData == null ? void 0 : actionData.fields) == null
                                ? void 0
                                : _c2.passwordConfirmation,
                            icon: HiOutlineLockClosed,
                            error:
                              (_d = actionData == null ? void 0 : actionData.fieldErrors) == null
                                ? void 0
                                : _d.passwordConfirmation,
                          },
                          void 0,
                          false,
                          {
                            fileName: "app/routes/auth.reset-password.tsx",
                            lineNumber: 106,
                            columnNumber: 13,
                          },
                          this,
                        ),
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                          "div",
                          { className: "h-0" },
                          void 0,
                          false,
                          {
                            fileName: "app/routes/auth.reset-password.tsx",
                            lineNumber: 108,
                            columnNumber: 13,
                          },
                          this,
                        ),
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                          inputMessage_default,
                          { error: actionData == null ? void 0 : actionData.formError, type: "error" },
                          void 0,
                          false,
                          {
                            fileName: "app/routes/auth.reset-password.tsx",
                            lineNumber: 109,
                            columnNumber: 13,
                          },
                          this,
                        ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "app/routes/auth.reset-password.tsx",
                      lineNumber: 103,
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
                      fileName: "app/routes/auth.reset-password.tsx",
                      lineNumber: 112,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    Button,
                    { type: "submit", loading, children: "Aggiorna password" },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.reset-password.tsx",
                      lineNumber: 113,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/routes/auth.reset-password.tsx",
                lineNumber: 101,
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
                      fileName: "app/routes/auth.reset-password.tsx",
                      lineNumber: 119,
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
                      fileName: "app/routes/auth.reset-password.tsx",
                      lineNumber: 120,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/routes/auth.reset-password.tsx",
                lineNumber: 118,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/routes/auth.reset-password.tsx",
          lineNumber: 89,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/routes/auth.reset-password.tsx",
      lineNumber: 88,
      columnNumber: 10,
    },
    this,
  );
}
_s(ResetPassword, "a1da38wKhv+4V/qsYDQGuvzjxvE=", false, () => [useLoaderData, useActionData, useNavigation]);
_c = ResetPassword;
let _c;
$RefreshReg$(_c, "ResetPassword");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export { ResetPassword as default, meta };
//# sourceMappingURL=/build/routes/auth.reset-password-XLUIHQCI.js.map
