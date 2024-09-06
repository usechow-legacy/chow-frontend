import React from "react";

type ContentState = {
  pagination: {
    page: number;
    limit: number;
    totalItems: number;
  };
};

const defaultState = {
  pagination: {
    page: 0,
    limit: 20,
    totalItems: 0,
  },
} as ContentState;

export const ContentContext = React.createContext<ContentState>(defaultState);

export default function ContentContextProvider({ children }: { children: React.ReactNode }) {
  return <ContentContext.Provider value={defaultState}>{children}</ContentContext.Provider>;
}

export const useContentContext = () => React.useContext(ContentContext);
