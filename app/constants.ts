const API_LINK = "http://127.0.0.1:8080/v1";

export default {
  api: "http://api.usechow.com/v1",
  generateApiLink: (endpoint: string) => `${API_LINK}${endpoint}`,
};
