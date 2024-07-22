import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import "/build/_shared/chunk-3OA7EPJI.js";
import "/build/_shared/chunk-73VVEJMQ.js";
import { require_react } from "/build/_shared/chunk-BOXFZXVX.js";
import { ModelPageDialog, ModelsSidebar } from "/build/_shared/chunk-DIQ3WOQH.js";
import "/build/_shared/chunk-E4GXXL6C.js";
import "/build/_shared/chunk-EBXPWJPY.js";
import { require_node } from "/build/_shared/chunk-G7CHZRZX.js";
import "/build/_shared/chunk-GIAAE3CH.js";
import "/build/_shared/chunk-HNJHG76H.js";
import "/build/_shared/chunk-JVB3PO4V.js";
import "/build/_shared/chunk-LLYFTH6F.js";
import { __toESM } from "/build/_shared/chunk-PNG5AS42.js";
import "/build/_shared/chunk-TDETTBEG.js";
import "/build/_shared/chunk-TXTFUIFL.js";
import "/build/_shared/chunk-UPT2TWCH.js";
import "/build/_shared/chunk-UWV35TSL.js";
import { require_session } from "/build/_shared/chunk-V22J52NZ.js";
import "/build/_shared/chunk-WBSKMFFV.js";
import { Outlet, useLoaderData, useLocation, useNavigate } from "/build/_shared/chunk-WQXRAIMQ.js";
import "/build/_shared/chunk-X22ZLMVK.js";
import { require_jsx_dev_runtime } from "/build/_shared/chunk-XU7DNSPJ.js";

// app/routes/_projects.$projectSlug.models.tsx
const import_node = __toESM(require_node(), 1);
const import_react2 = __toESM(require_react(), 1);
const import_session = __toESM(require_session(), 1);
const import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime(), 1);
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, `"app/routes/_projects.$projectSlug.models.tsx"${id}`);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
let prevRefreshReg;
let prevRefreshSig;
const _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/routes/_projects.$projectSlug.models.tsx",
  );
  import.meta.hot.lastModified = "1707482591346.797";
}
function Models() {
  _s();
  const { sections } = useLoaderData();
  const navigate = useNavigate();
  const location = useLocation();
  (0, import_react2.useEffect)(() => {
    if (location.pathname && location.pathname.split("/").length === 3) {
      const splittedPathname = location.pathname.split("/");
      navigate(`/${splittedPathname[1]}/${splittedPathname[2]}/content`);
    }
  }, [location.pathname]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
    "div",
    {
      className: "flex flex-row w-full h-full",
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          ModelsSidebar,
          { title: "Models", sections, type: "models", isContent: location.pathname.split("/")[3] === "content" },
          void 0,
          false,
          {
            fileName: "app/routes/_projects.$projectSlug.models.tsx",
            lineNumber: 107,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          Outlet,
          {},
          void 0,
          false,
          {
            fileName: "app/routes/_projects.$projectSlug.models.tsx",
            lineNumber: 108,
            columnNumber: 7,
          },
          this,
        ),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
          ModelPageDialog,
          { sections },
          void 0,
          false,
          {
            fileName: "app/routes/_projects.$projectSlug.models.tsx",
            lineNumber: 110,
            columnNumber: 7,
          },
          this,
        ),
      ],
    },
    void 0,
    true,
    {
      fileName: "app/routes/_projects.$projectSlug.models.tsx",
      lineNumber: 106,
      columnNumber: 10,
    },
    this,
  );
}
_s(Models, "rgrYdSNzUXbZK6pnRYW/0AyAQgY=", false, () => [useLoaderData, useNavigate, useLocation]);
_c = Models;
let _c;
$RefreshReg$(_c, "Models");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export { Models as default };
//# sourceMappingURL=/build/routes/_projects.$projectSlug.models-T5F3FAWA.js.map
