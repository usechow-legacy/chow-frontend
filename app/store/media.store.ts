import { create } from "zustand";
import { type DialogState } from "~/interfaces/core.type";
import type { MediaType } from "~/interfaces/media.type";

type MediaState = {
  files: Array<MediaType>;
  addFiles: (files: Array<MediaType>) => void;
  mediaDialogState: DialogState;
  selectedFiles: { [key: number]: boolean };
  setSelectedFiles: (selectedId: number, value: boolean) => void;
  editMediaDialogState: DialogState & {
    media: MediaType | undefined;
    setMedia: (media: MediaType) => void;
    setIsOpenAndMedia: (isOpen: boolean, media: MediaType | undefined) => void;
  };
  selectMediaDialogState: DialogState & {
    medias: Array<MediaType>;
    setMedias: (medias: Array<MediaType>) => void;
  };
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
  selectedFiles: {},
  setSelectedFiles: (selectedId: number, value: boolean) =>
    set((state) => ({
      selectedFiles: {
        ...state.selectedFiles,
        [selectedId]: value,
      },
    })),
  editMediaDialogState: {
    isOpen: false,
    setIsOpen: (isOpen: boolean) =>
      set((state) => ({
        editMediaDialogState: {
          ...state.editMediaDialogState,
          isOpen,
        },
      })),
    media: undefined,
    setMedia: (media: MediaType) =>
      set((state) => ({
        editMediaDialogState: {
          ...state.editMediaDialogState,
          media,
        },
      })),
    setIsOpenAndMedia: (isOpen: boolean, media: MediaType | undefined) =>
      set((state) => ({
        editMediaDialogState: {
          ...state.editMediaDialogState,
          isOpen,
          media,
        },
      })),
  },
  selectMediaDialogState: {
    isOpen: false,
    setIsOpen: (isOpen: boolean) =>
      set((state) => ({
        selectMediaDialogState: {
          ...state.selectMediaDialogState,
          isOpen,
        },
      })),
    medias: [],
    setMedias: (medias: Array<MediaType>) =>
      set((state) => ({
        selectMediaDialogState: {
          ...state.selectMediaDialogState,
          medias,
        },
      })),
  },
}));

export default useMediaStore;
