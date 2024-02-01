import { create } from "zustand";
import type Actions from "~/constants/actions.constants";
import type { DialogState } from "~/interfaces/core.type";

type ContentState = {
  contentSheetState: DialogState & {
    action: Actions.ADD_CONTENT | Actions.EDIT_CONTENT | undefined;
    setIsOpenAndAction: (
      isOpen: boolean,
      action: Actions.ADD_CONTENT | Actions.EDIT_CONTENT | undefined
    ) => void;
  };
  richTextEditorDialogState: DialogState;
};

const useContentStore = create<ContentState>((set) => ({
  contentSheetState: {
    isOpen: false,
    action: undefined,
    setIsOpen: (isOpen: boolean) =>
      set((state) => ({
        contentSheetState: {
          ...state.contentSheetState,
          isOpen,
        },
      })),
    setIsOpenAndAction: (isOpen, action) =>
      set((state) => ({
        contentSheetState: { ...state.contentSheetState, isOpen, action },
      })),
  },
  richTextEditorDialogState: {
    isOpen: false,
    setIsOpen: (isOpen: boolean) =>
      set((state) => ({
        richTextEditorDialogState: {
          ...state.richTextEditorDialogState,
          isOpen,
        },
      })),
  },
}));

export default useContentStore;
