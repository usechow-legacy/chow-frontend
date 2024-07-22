import { require_react_dom } from "/build/_shared/chunk-GIAAE3CH.js";
import { __commonJS } from "/build/_shared/chunk-PNG5AS42.js";

// node_modules/react-dom/client.js
const require_client = __commonJS({
  "node_modules/react-dom/client.js"(exports) {
    const m = require_react_dom();
    if (false) {
      exports.createRoot = m.createRoot;
      exports.hydrateRoot = m.hydrateRoot;
    } else {
      i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      exports.createRoot = (c, o) => {
        i.usingClientEntryPoint = true;
        try {
          return m.createRoot(c, o);
        } finally {
          i.usingClientEntryPoint = false;
        }
      };
      exports.hydrateRoot = (c, h, o) => {
        i.usingClientEntryPoint = true;
        try {
          return m.hydrateRoot(c, h, o);
        } finally {
          i.usingClientEntryPoint = false;
        }
      };
    }
    let i;
  },
});

export { require_client };
//# sourceMappingURL=/build/_shared/chunk-ZWGWGGVF.js.map
