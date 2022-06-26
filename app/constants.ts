export const API_LINK = "http://127.0.0.1:8080/v1";

export const generateApiLink = (endpoint: string) => `${API_LINK}${endpoint}`;
