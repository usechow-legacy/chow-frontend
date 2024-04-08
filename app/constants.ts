import Actions from "./constants/actions.constants";

export const API_LINK =
  process.env.NODE_ENV === "production" ? "http://api.usechow.com/v1" : "http://127.0.0.1:8080/v1";

export const buildApiLink = (endpoint: string) => `${API_LINK}${endpoint}`;

export default {
  payments: {
    publicKey:
      "pk_test_51OyBd9LVEJ0IIupi3QFYn2g27AziA4Ce3pUJ4ValGtoYGNkcbwGTMZ6Ol8BG0HNhVv9ikQi46l7kWokTrjxlSetp00435S0ujr",
  },
};

export const routes = {
  home: "/",
  auth: {
    login: "/auth/login",
    logout: "/auth/logout",
    signup: "/auth/signup",
    forgotPassword: "/auth/forgot-password",
    checkEmail: (email: string) => `/auth/check-your-email?email=${email}`,
    sendVerificationEmail: "/auth/send-verification-email",
    verifyAccount: (email: string) => `/auth/verify-account?email=${email}`,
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
      buildAddSectionUri: (type: string) => `?${Actions.ADD_SECTION}=${type}`,
    },
    models: {
      buildAddModelUri: (section: number) => `?${Actions.ADD_MODEL}=${section}`,
      editModelUri: (model: number, section: number) => `?${Actions.EDIT_MODEL}=${model}&section=${section}`,
    },
    pages: {
      buildAddPageUri: (section: number) => `?action=add_page&section=${section}`,
    },
  },
};

export const validations = {
  firstname: {
    length: {
      min: 3,
      max: 64,
    },
  },
  lastname: {
    length: {
      min: 3,
      max: 64,
    },
  },
  password: {
    length: {
      min: 6,
      max: 64,
    },
  },
};

export const regex = {
  alphanumeric: new RegExp(/^[a-z\d\-_\s]+$/i),
  slug: new RegExp(/^[a-z0-9]+(?:(?:-|_)+[a-z0-9]+)*$/),
};
