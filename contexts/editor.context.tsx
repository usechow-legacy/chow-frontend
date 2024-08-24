"use client";

import { createContext, useContext } from "react";

type EditorState = {
  dialogs: {
    selectFieldType: boolean;
    field: boolean;
  };
};

const defaultState: EditorState = {
  dialogs: {
    selectFieldType: false,
    field: false,
  },
};

export const EditorContext = createContext<EditorState>(defaultState);

export default function EditorContextProvider({ children }: { children: React.ReactNode }) {
  return <EditorContext.Provider value={defaultState}>{children}</EditorContext.Provider>;
}

export const useEditorContent = () => useContext(EditorContext);
