import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { Statusbar } from "/build/_shared/chunk-7OF3XVYL.js";
import { require_react } from "/build/_shared/chunk-BOXFZXVX.js";
import { require_node } from "/build/_shared/chunk-G7CHZRZX.js";
import "/build/_shared/chunk-GIAAE3CH.js";
import "/build/_shared/chunk-HNJHG76H.js";
import { Button, actions_constants_default } from "/build/_shared/chunk-JVB3PO4V.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import { project_store_default } from "/build/_shared/chunk-TXTFUIFL.js";
import { inputMessage_default } from "/build/_shared/chunk-UPT2TWCH.js";
import "/build/_shared/chunk-UWV35TSL.js";
import { require_session } from "/build/_shared/chunk-V22J52NZ.js";
import { Dialog, Label } from "/build/_shared/chunk-WBSKMFFV.js";
import { Outlet, useFetcher, useLoaderData } from "/build/_shared/chunk-WQXRAIMQ.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";
import "/build/_shared/chunk-YWNQ6CTK.js";

// app/routes/_projects.tsx
const import_node = __toESM(require_node(), 1);

// app/components/invites/invite.dialog.tsx
const import_react = __toESM(require_react(), 1);
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/components/invites/invite.dialog.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/components/invites/invite.dialog.tsx",
  );
  import.meta.hot.lastModified = "1707482591336.624";
}
function InviteDialog() {
  let _a;
  let _b;
  _s();
  const invites = useFetcher();
  const [loading, setLoading] = (0, import_react.useState)(false);
  const [value, setValue] = (0, import_react.useState)();
  const [info, setInfo] = (0, import_react.useState)();
  const [error, setError] = (0, import_react.useState)();
  const { inviteDialogState } = project_store_default((state) => state);
  (0, import_react.useEffect)(() => {
    let _a2;
    const result = invites.data;
    setInfo(void 0);
    setError(void 0);
    if (result && invites.state === "idle") {
      if (result == null ? void 0 : result.success) {
        setError(void 0);
        setInfo(
          `L'utente ${
            (_a2 = result == null ? void 0 : result.data) == null ? void 0 : _a2.email
          } \xE8 stato invitato con successo!`,
        );
      } else {
        setInfo(void 0);
        setError(result == null ? void 0 : result.error);
      }
    }
    setLoading(invites.state === "submitting" || invites.state === "loading");
  }, [invites]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    Dialog,
    {
      title: "Invita nuovi membri",
      dialogState: {
        ...inviteDialogState,
      },
      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
        invites.Form,
        {
          method: "POST",
          className: "space-y-6",
          action: "/invites",
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "input",
              {
                type: "hidden",
                name: "project",
                value: (_a = inviteDialogState.project) == null ? void 0 : _a.physicalName,
              },
              void 0,
              false,
              {
                fileName: "app/components/invites/invite.dialog.tsx",
                lineNumber: 59,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "div",
              {
                className: "w-528",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    Label,
                    {
                      children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                        "div",
                        { className: "flex flex-row justify-center", children: "Indirizzo email" },
                        void 0,
                        false,
                        {
                          fileName: "app/components/invites/invite.dialog.tsx",
                          lineNumber: 62,
                          columnNumber: 13,
                        },
                        this,
                      ),
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/invites/invite.dialog.tsx",
                      lineNumber: 61,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "div",
                    {
                      className: `flex flex-row items-center p-1 pl-4 border border-gray-84 rounded-lg ${
                        loading && "bg-gray-94"
                      }`,
                      children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                          "input",
                          {
                            disabled: loading,
                            type: "email",
                            name: "email",
                            placeholder: "john@usechow.com",
                            value: value != null ? value : "",
                            onChange: (e) => setValue(e.target.value),
                            className: `w-full outline-none bg-transparent placeholder:text-gray-40 text-sm ${
                              loading && "text-gray"
                            }`,
                          },
                          void 0,
                          false,
                          {
                            fileName: "app/components/invites/invite.dialog.tsx",
                            lineNumber: 65,
                            columnNumber: 13,
                          },
                          this,
                        ),
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                          Button,
                          {
                            type: "submit",
                            name: "action",
                            value: actions_constants_default.SEND_INVITES,
                            loading,
                            children: "Invita",
                          },
                          void 0,
                          false,
                          {
                            fileName: "app/components/invites/invite.dialog.tsx",
                            lineNumber: 66,
                            columnNumber: 13,
                          },
                          this,
                        ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "app/components/invites/invite.dialog.tsx",
                      lineNumber: 64,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "div",
                    {
                      className: "pt-1",
                      children: [
                        info &&
                          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                            inputMessage_default,
                            { error: info, type: "info" },
                            void 0,
                            false,
                            {
                              fileName: "app/components/invites/invite.dialog.tsx",
                              lineNumber: 72,
                              columnNumber: 22,
                            },
                            this,
                          ),
                        error &&
                          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                            inputMessage_default,
                            { error, type: "error" },
                            void 0,
                            false,
                            {
                              fileName: "app/components/invites/invite.dialog.tsx",
                              lineNumber: 73,
                              columnNumber: 23,
                            },
                            this,
                          ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "app/components/invites/invite.dialog.tsx",
                      lineNumber: 71,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/invites/invite.dialog.tsx",
                lineNumber: 60,
                columnNumber: 9,
              },
              this,
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              "div",
              {
                className: "flex flex-col space-y-4",
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "h4",
                    { className: "text-sm font-medium", children: "Il tuo team" },
                    void 0,
                    false,
                    {
                      fileName: "app/components/invites/invite.dialog.tsx",
                      lineNumber: 78,
                      columnNumber: 11,
                    },
                    this,
                  ),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    "div",
                    {
                      className: "space-y-4",
                      children:
                        (_b = inviteDialogState.project) == null
                          ? void 0
                          : _b.admins.map((admin) =>
                              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                "div",
                                {
                                  className: "flex flex-row items-center space-x-4",
                                  children: [
                                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                      "div",
                                      {
                                        className:
                                          "flex flex-row items-center justify-center text-sm font-medium rounded-lg bg-gray-94 w-9 h-9",
                                        children: `${admin.firstname.charAt(0)}${admin.lastname.charAt(0)}`,
                                      },
                                      void 0,
                                      false,
                                      {
                                        fileName: "app/components/invites/invite.dialog.tsx",
                                        lineNumber: 82,
                                        columnNumber: 17,
                                      },
                                      this,
                                    ),
                                    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                      "div",
                                      {
                                        className: "flex flex-col",
                                        children: [
                                          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                            "h4",
                                            {
                                              className: "text-sm font-medium",
                                              children: `${admin.firstname} ${admin.lastname}`,
                                            },
                                            void 0,
                                            false,
                                            {
                                              fileName: "app/components/invites/invite.dialog.tsx",
                                              lineNumber: 86,
                                              columnNumber: 19,
                                            },
                                            this,
                                          ),
                                          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                                            "p",
                                            { className: "text-xs text-opacity-70", children: admin.email },
                                            void 0,
                                            false,
                                            {
                                              fileName: "app/components/invites/invite.dialog.tsx",
                                              lineNumber: 87,
                                              columnNumber: 19,
                                            },
                                            this,
                                          ),
                                        ],
                                      },
                                      void 0,
                                      true,
                                      {
                                        fileName: "app/components/invites/invite.dialog.tsx",
                                        lineNumber: 85,
                                        columnNumber: 17,
                                      },
                                      this,
                                    ),
                                  ],
                                },
                                admin.id,
                                true,
                                {
                                  fileName: "app/components/invites/invite.dialog.tsx",
                                  lineNumber: 81,
                                  columnNumber: 61,
                                },
                                this,
                              ),
                            ),
                    },
                    void 0,
                    false,
                    {
                      fileName: "app/components/invites/invite.dialog.tsx",
                      lineNumber: 80,
                      columnNumber: 11,
                    },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "app/components/invites/invite.dialog.tsx",
                lineNumber: 77,
                columnNumber: 9,
              },
              this,
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "app/components/invites/invite.dialog.tsx",
          lineNumber: 58,
          columnNumber: 7,
        },
        this,
      ),
    },
    void 0,
    false,
    {
      fileName: "app/components/invites/invite.dialog.tsx",
      lineNumber: 55,
      columnNumber: 10,
    },
    this,
  );
}
_s(InviteDialog, "MwKKKuzeVqOTcxcb3+gflzQwjg4=", false, () => [useFetcher, project_store_default]);
_c = InviteDialog;
let _c;
$RefreshReg$(_c, "InviteDialog");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;

// app/routes/_projects.tsx
const import_session = __toESM(require_session(), 1);
const import_jsx_dev_runtime2 = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/routes/_projects.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s2 = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/routes/_projects.tsx",
  );
  import.meta.hot.lastModified = "1707482591348.7622";
}
const meta = () => [
  {
    title: "Projects | Chow",
  },
];
function Index() {
  _s2();
  const { user } = useLoaderData();
  return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
    "div",
    {
      className: "flex flex-col w-screen h-full overflow-x-hidden",
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
          "div",
          {
            children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              Statusbar,
              { user },
              void 0,
              false,
              {
                fileName: "app/routes/_projects.tsx",
                lineNumber: 51,
                columnNumber: 9,
              },
              this,
            ),
          },
          void 0,
          false,
          {
            fileName: "app/routes/_projects.tsx",
            lineNumber: 50,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
          "div",
          {
            className: "flex-grow",
            children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              Outlet,
              {},
              void 0,
              false,
              {
                fileName: "app/routes/_projects.tsx",
                lineNumber: 54,
                columnNumber: 9,
              },
              this,
            ),
          },
          void 0,
          false,
          {
            fileName: "app/routes/_projects.tsx",
            lineNumber: 53,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
          InviteDialog,
          {},
          void 0,
          false,
          {
            fileName: "app/routes/_projects.tsx",
            lineNumber: 57,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/routes/_projects.tsx",
      lineNumber: 49,
      columnNumber: 10,
    },
    this,
  );
}
_s2(Index, "FpjQZylbefWQChk+MjGNfSb2jDo=", false, () => [useLoaderData]);
_c2 = Index;
let _c2;
$RefreshReg$(_c2, "Index");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export { Index as default, meta };
//# sourceMappingURL=/build/routes/_projects-PJT3QC6H.js.map
