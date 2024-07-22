import { getRedirectUrl_default } from "/build/_shared/chunk-2L6JJF5I.js";
import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { Input } from "/build/_shared/chunk-BIPEONUF.js";
import "/build/_shared/chunk-BOXFZXVX.js";
import { require_node } from "/build/_shared/chunk-G7CHZRZX.js";
import "/build/_shared/chunk-GIAAE3CH.js";
import { HiOutlineEnvelopeOpen, HiOutlineLockClosed, HiOutlineUser } from "/build/_shared/chunk-HNJHG76H.js";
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

// app/routes/auth.signup.tsx
const import_node = __toESM(require_node(), 1);
const import_session = __toESM(require_session(), 1);
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/routes/auth.signup.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/routes/auth.signup.tsx",
  );
  import.meta.hot.lastModified = "1709204364039.0237";
}
const meta = () => [
  {
    title: "Signup | Chow",
  },
];
function Signup() {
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
          className: "flex flex-col px-8 py-8 space-y-8 sm:w-2/3 lg:w-2/5 xl:w-2/5 2xl:w-2/5",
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
                    fileName: "app/routes/auth.signup.tsx",
                    lineNumber: 101,
                    columnNumber: 11,
                  },
                  this,
                ),
              },
              void 0,
              false,
              {
                fileName: "app/routes/auth.signup.tsx",
                lineNumber: 100,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "h1",
              { className: "text-3xl font-bold text-center", children: "Iscriviti" },
              void 0,
              false,
              {
                fileName: "app/routes/auth.signup.tsx",
                lineNumber: 103,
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
                      fileName: "app/routes/auth.signup.tsx",
                      lineNumber: 105,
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
                                children: [
                                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                    "div",
                                    {
                                      className: "grid grid-cols-2 gap-x-4",
                                      children: [
                                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                          Input,
                                          {
                                            name: "firstname",
                                            type: "text",
                                            label: "Nome",
                                            placeholder: "Mario",
                                            icon: HiOutlineUser,
                                          },
                                          void 0,
                                          false,
                                          {
                                            fileName: "app/routes/auth.signup.tsx",
                                            lineNumber: 111,
                                            columnNumber: 19,
                                          },
                                          this,
                                        ),
                                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                          Input,
                                          {
                                            name: "lastname",
                                            type: "text",
                                            label: "Cognome",
                                            placeholder: "Rossi",
                                            icon: HiOutlineUser,
                                          },
                                          void 0,
                                          false,
                                          {
                                            fileName: "app/routes/auth.signup.tsx",
                                            lineNumber: 112,
                                            columnNumber: 19,
                                          },
                                          this,
                                        ),
                                      ],
                                    },
                                    void 0,
                                    true,
                                    {
                                      fileName: "app/routes/auth.signup.tsx",
                                      lineNumber: 110,
                                      columnNumber: 17,
                                    },
                                    this,
                                  ),
                                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                    inputMessage_default,
                                    {
                                      error:
                                        (_a = actionData == null ? void 0 : actionData.fieldErrors) == null
                                          ? void 0
                                          : _a.name,
                                      type: "error",
                                    },
                                    void 0,
                                    false,
                                    {
                                      fileName: "app/routes/auth.signup.tsx",
                                      lineNumber: 114,
                                      columnNumber: 17,
                                    },
                                    this,
                                  ),
                                ],
                              },
                              void 0,
                              true,
                              {
                                fileName: "app/routes/auth.signup.tsx",
                                lineNumber: 109,
                                columnNumber: 15,
                              },
                              this,
                            ),
                            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                              Input,
                              {
                                name: "email",
                                type: "email",
                                label: "Email",
                                placeholder: "mario.rossi@email.com",
                                defaultValue:
                                  (_b = actionData == null ? void 0 : actionData.fields) == null ? void 0 : _b.email,
                                icon: HiOutlineEnvelopeOpen,
                                error:
                                  (_c2 = actionData == null ? void 0 : actionData.fieldErrors) == null
                                    ? void 0
                                    : _c2.email,
                              },
                              void 0,
                              false,
                              {
                                fileName: "app/routes/auth.signup.tsx",
                                lineNumber: 117,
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
                                        (_d = actionData == null ? void 0 : actionData.fields) == null
                                          ? void 0
                                          : _d.password,
                                      icon: HiOutlineLockClosed,
                                      error:
                                        (_e = actionData == null ? void 0 : actionData.fieldErrors) == null
                                          ? void 0
                                          : _e.password,
                                    },
                                    void 0,
                                    false,
                                    {
                                      fileName: "app/routes/auth.signup.tsx",
                                      lineNumber: 120,
                                      columnNumber: 17,
                                    },
                                    this,
                                  ),
                                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                    inputMessage_default,
                                    { error: actionData == null ? void 0 : actionData.formError, type: "error" },
                                    void 0,
                                    false,
                                    {
                                      fileName: "app/routes/auth.signup.tsx",
                                      lineNumber: 122,
                                      columnNumber: 17,
                                    },
                                    this,
                                  ),
                                ],
                              },
                              void 0,
                              true,
                              {
                                fileName: "app/routes/auth.signup.tsx",
                                lineNumber: 119,
                                columnNumber: 15,
                              },
                              this,
                            ),
                          ],
                        },
                        void 0,
                        true,
                        {
                          fileName: "app/routes/auth.signup.tsx",
                          lineNumber: 108,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.signup.tsx",
                      lineNumber: 107,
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
                      fileName: "app/routes/auth.signup.tsx",
                      lineNumber: 127,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    Button,
                    { type: "submit", loading, children: "Iscriviti" },
                    void 0,
                    false,
                    {
                      fileName: "app/routes/auth.signup.tsx",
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
                fileName: "app/routes/auth.signup.tsx",
                lineNumber: 104,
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
                        { className: "text-sm", children: "Possiedi gi\xE0 un account?" },
                        void 0,
                        false,
                        {
                          fileName: "app/routes/auth.signup.tsx",
                          lineNumber: 135,
                          columnNumber: 13,
                        },
                        this,
                      ),
                      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                        "a",
                        {
                          href: getRedirectUrl_default(routes.auth.login, loaderData.redirectTo),
                          className: "text-sm font-semibold underline text-success",
                          children: "Accedi!",
                        },
                        void 0,
                        false,
                        {
                          fileName: "app/routes/auth.signup.tsx",
                          lineNumber: 136,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    ],
                  },
                  void 0,
                  true,
                  {
                    fileName: "app/routes/auth.signup.tsx",
                    lineNumber: 134,
                    columnNumber: 11,
                  },
                  this,
                ),
              },
              void 0,
              false,
              {
                fileName: "app/routes/auth.signup.tsx",
                lineNumber: 133,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/routes/auth.signup.tsx",
          lineNumber: 99,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/routes/auth.signup.tsx",
      lineNumber: 98,
      columnNumber: 10,
    },
    this,
  );
}
_s(Signup, "qmQzF1BYq6rTnaatOhyEazTX2JQ=", false, () => [useLoaderData, useActionData, useNavigation]);
_c = Signup;
let _c;
$RefreshReg$(_c, "Signup");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export { Signup as default, meta };
//# sourceMappingURL=/build/routes/auth.signup-UWKQESSO.js.map
