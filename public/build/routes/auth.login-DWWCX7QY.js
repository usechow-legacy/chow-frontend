import { getRedirectUrl_default } from "/build/_shared/chunk-2L6JJF5I.js";
import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { Input } from "/build/_shared/chunk-BIPEONUF.js";
import "/build/_shared/chunk-BOXFZXVX.js";
import "/build/_shared/chunk-GIAAE3CH.js";
import { HiOutlineEnvelopeOpen, HiOutlineLockClosed } from "/build/_shared/chunk-HNJHG76H.js";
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

// app/routes/auth.login.tsx
const import_lodash = __toESM(require_lodash(), 1);
const import_session = __toESM(require_session(), 1);
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/routes/auth.login.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/routes/auth.login.tsx",
  );
  import.meta.hot.lastModified = "1709204364038.0872";
}
const meta = () => [
  {
    title: "Login | Chow",
  },
];
function Login() {
  let _a;
  let _b;
  let _c2;
  let _d;
  let _e;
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
                    fileName: "app/routes/auth.login.tsx",
                    lineNumber: 86,
                    columnNumber: 11,
                  },
                  this,
                ),
              },
              void 0,
              false,
              {
                fileName: "app/routes/auth.login.tsx",
                lineNumber: 85,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "h1",
              { className: "text-3xl font-bold text-center", children: "Accedi" },
              void 0,
              false,
              {
                fileName: "app/routes/auth.login.tsx",
                lineNumber: 88,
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
                      fileName: "app/routes/auth.login.tsx",
                      lineNumber: 90,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "fieldset",
                    {
                      disabled: loading,
                      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                        "div",
                        {
                          className: "space-y-4",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                              "div",
                              {
                                className: "flex flex-col space-y-1",
                                children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                  Input,
                                  {
                                    name: "email",
                                    type: "email",
                                    label: "Email",
                                    placeholder: "example@example.com",
                                    defaultValue:
                                      (_a = actionData == null ? void 0 : actionData.fields) == null
                                        ? void 0
                                        : _a.email,
                                    icon: HiOutlineEnvelopeOpen,
                                    error:
                                      (_b = actionData == null ? void 0 : actionData.fieldErrors) == null
                                        ? void 0
                                        : _b.email,
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName: "app/routes/auth.login.tsx",
                                    lineNumber: 94,
                                    columnNumber: 17,
                                  },
                                  this,
                                ),
                              },
                              void 0,
                              false,
                              {
                                fileName: "app/routes/auth.login.tsx",
                                lineNumber: 93,
                                columnNumber: 15,
                              },
                              this,
                            ),
                            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                              "div",
                              {
                                className: "flex flex-col space-y-2",
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                    Input,
                                    {
                                      name: "password",
                                      type: "password",
                                      label: "Password",
                                      placeholder: "Password",
                                      defaultValue:
                                        (_c2 = actionData == null ? void 0 : actionData.fields) == null
                                          ? void 0
                                          : _c2.password,
                                      icon: HiOutlineLockClosed,
                                      error:
                                        (_d = actionData == null ? void 0 : actionData.fieldErrors) == null
                                          ? void 0
                                          : _d.password,
                                    },
                                    void 0,
                                    false,
                                    {
                                      fileName: "app/routes/auth.login.tsx",
                                      lineNumber: 98,
                                      columnNumber: 17,
                                    },
                                    this,
                                  ),
                                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                    "div",
                                    {
                                      className: "flex flex-row justify-end",
                                      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                        "a",
                                        {
                                          href: routes.auth.forgotPassword,
                                          className: "text-sm text-gray-40",
                                          children: "Password dimenticata?",
                                        },
                                        void 0,
                                        false,
                                        {
                                          fileName: "app/routes/auth.login.tsx",
                                          lineNumber: 101,
                                          columnNumber: 19,
                                        },
                                        this,
                                      ),
                                    },
                                    void 0,
                                    false,
                                    {
                                      fileName: "app/routes/auth.login.tsx",
                                      lineNumber: 100,
                                      columnNumber: 17,
                                    },
                                    this,
                                  ),
                                  _getFormError(
                                    (_e = loaderData.redirectTo) != null ? _e : "/",
                                    actionData == null ? void 0 : actionData.formError,
                                  ),
                                ],
                              },
                              void 0,
                              true,
                              {
                                fileName: "app/routes/auth.login.tsx",
                                lineNumber: 97,
                                columnNumber: 15,
                              },
                              this,
                            ),
                          ],
                        },
                        void 0,
                        true,
                        {
                          fileName: "app/routes/auth.login.tsx",
                          lineNumber: 92,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.login.tsx",
                      lineNumber: 91,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "div",
                    { className: "h-2" },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.login.tsx",
                      lineNumber: 111,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    Button,
                    { type: "submit", loading, children: "Accedi" },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.login.tsx",
                      lineNumber: 112,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/routes/auth.login.tsx",
                lineNumber: 89,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "div",
              {
                className: "flex flex-row justify-center",
                children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                  "div",
                  {
                    className: "flex flex-row space-x-2 text-gray-40",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                        "p",
                        { className: "text-sm", children: "Non possiedi ancora un account?" },
                        void 0,
                        false,
                        {
                          fileName: "app/routes/auth.login.tsx",
                          lineNumber: 119,
                          columnNumber: 13,
                        },
                        this,
                      ),
                      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                        "a",
                        {
                          href: getRedirectUrl_default(routes.auth.signup, loaderData.redirectTo),
                          className: "text-sm font-semibold underline text-success",
                          children: "Crealo subito!",
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/routes/auth.login.tsx",
                          lineNumber: 120,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    ],
                  },
                  void 0,
                  true,
                  {
                    fileName: "app/routes/auth.login.tsx",
                    lineNumber: 118,
                    columnNumber: 11,
                  },
                  this,
                ),
              },
              void 0,
              false,
              {
                fileName: "app/routes/auth.login.tsx",
                lineNumber: 117,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/routes/auth.login.tsx",
          lineNumber: 84,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/routes/auth.login.tsx",
      lineNumber: 83,
      columnNumber: 10,
    },
    this,
  );
}
_s(Login, "qmQzF1BYq6rTnaatOhyEazTX2JQ=", false, () => [useLoaderData, useActionData, useNavigation]);
_c = Login;
const _getFormError = (redirectTo, formError) => {
  if (import_lodash.default.isUndefined(formError)) {
    return null;
  }
  if (formError === "ACCOUNT_NOT_VERIFIED") {
    return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
      inputMessage_default,
      {
        type: "info",
        children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          "p",
          {
            children: [
              "Prima di poter accedere devi verificare il tuo account,",
              " ",
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                "a",
                {
                  href: getRedirectUrl_default(routes.auth.sendVerificationEmail, redirectTo),
                  className: "font-semibold underline",
                  children: "verificalo ora!",
                },
                void 0,
                false,
                {
                  fileName: "app/routes/auth.login.tsx",
                  lineNumber: 140,
                  columnNumber: 11,
                },
                this,
              ),
            ],
          },
          void 0,
          true,
          {
            fileName: "app/routes/auth.login.tsx",
            lineNumber: 138,
            columnNumber: 9,
          },
          this,
        ),
      },
      void 0,
      false,
      {
        fileName: "app/routes/auth.login.tsx",
        lineNumber: 137,
        columnNumber: 12,
      },
      this,
    );
  }
  if (formError === "WRONG_CREDENTIALS") {
    return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
      inputMessage_default,
      { error: "Credenziali errate.", type: "error" },
      void 0,
      false,
      {
        fileName: "app/routes/auth.login.tsx",
        lineNumber: 147,
        columnNumber: 12,
      },
      this,
    );
  }
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    inputMessage_default,
    { error: "Si \xE8 verificato un errore, riprova pi\xF9 tardi.", type: "error" },
    void 0,
    false,
    {
      fileName: "app/routes/auth.login.tsx",
      lineNumber: 149,
      columnNumber: 10,
    },
    this,
  );
};
let _c;
$RefreshReg$(_c, "Login");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export { Login as default, meta };
//# sourceMappingURL=/build/routes/auth.login-DWWCX7QY.js.map
