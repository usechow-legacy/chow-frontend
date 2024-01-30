import { create } from "zustand";
import Actions from "~/constants/actions.constants";
import type { DialogState } from "~/interfaces/core.type";

type ContentState = {
  contentSheetState: DialogState & {
    action: Actions.ADD_CONTENT | Actions.EDIT_CONTENT;
    setIsOpenAndAction: (
      isOpen: boolean,
      action: Actions.ADD_CONTENT | Actions.EDIT_CONTENT
    ) => void;
  };
};

const useContentStore = create<ContentState>((set) => ({
  contentSheetState: {
    isOpen: false,
    action: Actions.ADD_CONTENT,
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
}));

export default useContentStore;
