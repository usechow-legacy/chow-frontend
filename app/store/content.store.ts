import { create } from "zustand";
import type Actions from "~/constants/actions.constants";
import type { DialogState } from "~/interfaces/core.type";
import { type MediaType } from "~/interfaces/media.type";

type ContentState = {
  contentSheetState: DialogState & {
    action: Actions.ADD_CONTENT | Actions.EDIT_CONTENT | undefined;
    row: { [key: string]: unknown } | undefined;
    setIsOpenAndAction: (isOpen: boolean, action: Actions.ADD_CONTENT | Actions.EDIT_CONTENT | undefined) => void;
    setIsOpenAndActionAndRow: (
      isOpen: boolean,
      action: Actions.ADD_CONTENT | Actions.EDIT_CONTENT | undefined,
      row: { [key: string]: unknown },
    ) => void;
  };
  richTextEditorDialogState: DialogState & {
    fieldPhysicalName: string;
    setIsOpenAndFieldPhysicalName: (isOpen: boolean, fieldPhysicalName: string) => void;
    text: { [key: string]: string };
    setText: (fieldPhysicalName: string, value: string) => void;
  };

  selectMediaDialogState: DialogState & {
    field: string | undefined;
    multiple: boolean;
    setIsOpenAndFieldAndMultiple: (isOpen: boolean, field: string | undefined, multiple: boolean) => void;
    medias: { [key: string]: Array<MediaType> };
    setMedias: (field: string, medias: Array<MediaType>) => void;
  };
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
    row: undefined,
    setIsOpenAndActionAndRow: (isOpen, action, row) =>
      set((state) => ({
        contentSheetState: {
          ...state.contentSheetState,
          isOpen,
          action,
          row,
        },
      })),
  },
  richTextEditorDialogState: {
    fieldPhysicalName: "",
    setIsOpenAndFieldPhysicalName: (isOpen: boolean, fieldPhysicalName: string | undefined) =>
      set((state) => ({
        richTextEditorDialogState: {
          ...state.richTextEditorDialogState,
          isOpen,
          fieldPhysicalName: fieldPhysicalName || "",
        },
      })),
    isOpen: false,
    setIsOpen: (isOpen: boolean) =>
      set((state) => ({
        richTextEditorDialogState: {
          ...state.richTextEditorDialogState,
          isOpen,
        },
      })),
    text: {},
    setText: (fieldPhysicalName, value) =>
      set((state) => ({
        richTextEditorDialogState: {
          ...state.richTextEditorDialogState,
          fieldPhysicalName,
          text: {
            ...state.richTextEditorDialogState.text,
            [fieldPhysicalName]: value,
          },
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
    field: undefined,
    multiple: false,
    setIsOpenAndFieldAndMultiple: (isOpen, field, multiple) =>
      set((state) => ({
        selectMediaDialogState: {
          ...state.selectMediaDialogState,
          isOpen,
          field,
          multiple,
        },
      })),
    medias: {},
    setMedias: (field: string, medias: Array<MediaType>) =>
      set((state) => ({
        selectMediaDialogState: {
          ...state.selectMediaDialogState,
          medias: {
            ...state.selectMediaDialogState.medias,
            [field]: medias,
          },
        },
      })),
  },
}));

export default useContentStore;
