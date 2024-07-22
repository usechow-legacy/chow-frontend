import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { create } from "/build/_shared/chunk-WBSKMFFV.js";

// app/store/media.store.ts
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/store/media.store.ts",
  );
  import.meta.hot.lastModified = "1709158991132.4727";
}
const useMediaStore = create((set) => ({
  files: [],
  addFiles: (files) => set({ files }),
  mediaDialogState: {
    isOpen: false,
    setIsOpen: (isOpen) =>
      set((state) => ({
        mediaDialogState: {
          ...state.mediaDialogState,
          isOpen,
        },
      })),
  },
  // selectedFiles: {},
  // setSelectedFiles: (selectedId: number, value: boolean) =>
  //   set((state) => ({
  //     selectedFiles: {
  //       ...state.selectedFiles,
  //       [selectedId]: value,
  //     },
  //   })),
  editMediaDialogState: {
    isOpen: false,
    setIsOpen: (isOpen) =>
      set((state) => ({
        editMediaDialogState: {
          ...state.editMediaDialogState,
          isOpen,
        },
      })),
    media: void 0,
    setMedia: (media) =>
      set((state) => ({
        editMediaDialogState: {
          ...state.editMediaDialogState,
          media,
        },
      })),
    setIsOpenAndMedia: (isOpen, media) =>
      set((state) => ({
        editMediaDialogState: {
          ...state.editMediaDialogState,
          isOpen,
          media,
        },
      })),
  },
}));
const media_store_default = useMediaStore;

export { media_store_default };
//# sourceMappingURL=/build/_shared/chunk-WN5UNEBM.js.map
