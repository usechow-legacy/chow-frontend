import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { actions_constants_default } from "/build/_shared/chunk-JVB3PO4V.js";

// app/constants.ts
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/constants.ts",
  );
  import.meta.hot.lastModified = "1709203020625.6643";
}
const routes = {
  home: "/",
  auth: {
    login: "/auth/login",
    logout: "/auth/logout",
    signup: "/auth/signup",
    forgotPassword: "/auth/forgot-password",
    checkEmail: (email) => `/auth/check-your-email?email=${email}`,
    sendVerificationEmail: "/auth/send-verification-email",
    verifyAccount: (email) => `/auth/verify-account?email=${email}`,
  },
  projects: {
    index: "/projects",
    new: {
      info: "/projects/new",
      plans: "/projects/new/plans",
      checkout: "/projects/new/checkout",
    },
  },
  editor: {
    index: "/editor",
    sections: {
      buildAddSectionUri: (type) => `?${actions_constants_default.ADD_SECTION}=${type}`,
    },
    models: {
      buildAddModelUri: (section) => `?${actions_constants_default.ADD_MODEL}=${section}`,
      editModelUri: (model, section) => `?${actions_constants_default.EDIT_MODEL}=${model}&section=${section}`,
    },
    pages: {
      buildAddPageUri: (section) => `?action=add_page&section=${section}`,
    },
  },
};

export { routes };
//# sourceMappingURL=/build/_shared/chunk-LLYFTH6F.js.map
