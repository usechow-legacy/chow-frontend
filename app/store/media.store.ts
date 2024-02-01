import { create } from "zustand";
import { type DialogState } from "~/interfaces/core.type";
import type { MediaType } from "~/interfaces/media.type";

type MediaState = {
  files: Array<MediaType>;
  addFiles: (files: Array<MediaType>) => void;
  mediaDialogState: DialogState;
};

const useMediaStore = create<MediaState>((set) => ({
  files: [],
  addFiles: (files) => set({ files }),
  mediaDialogState: {
    isOpen: false,
    setIsOpen: (isOpen: boolean) =>
      set((state) => ({
        mediaDialogState: {
          ...state.mediaDialogState,
          isOpen,
        },
      })),
  },
}));

export default useMediaStore;
