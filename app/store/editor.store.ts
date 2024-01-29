import { create } from "zustand";
import Actions from "~/constants/actions.constants";
import type { DialogState } from "~/interfaces/core.type";
import type { FieldType } from "~/interfaces/fields/field.type";

type SectionDialogStateType = DialogState & {
  type: "models" | "pages" | "";
  setOpenAndType: (isOpen: boolean, type: "models" | "pages" | "") => void;
};

type DeleteSectionDialogStateType = DialogState & {
  id: number | undefined;
  setOpenAndId: (isOpen: boolean, id: number | undefined) => void;
};

type EditorState = {
  selectFieldType: DialogState & {
    selected: number;
    setSelected: (selected: number) => void;
  };
  sectionDialogState: SectionDialogStateType;
  deleteSectionDialogState: DeleteSectionDialogStateType;
  fieldEditor: DialogState & {
    values: { [key: string]: unknown };
    setValues: (values: { [key: string]: unknown }) => void;
    errors: { [key: string]: string };
    setErrors: (errors: { [key: string]: string }) => void;
    action: Actions.ADD_FIELD | Actions.EDIT_FIELD;
    setAction: (action: Actions.ADD_FIELD | Actions.EDIT_FIELD) => void;
    currentField: FieldType | undefined;
    setCurrentField: (currentField: FieldType | undefined) => void;
  };
};

const useEditorState = create<EditorState>((set) => ({
  selectFieldType: {
    isOpen: false,
    setIsOpen: (isOpen) =>
      set((state) => ({
        selectFieldType: { ...state.selectFieldType, isOpen },
      })),
    selected: 0,
    setSelected: (selected) =>
      set((state) => ({
        selectFieldType: { ...state.selectFieldType, selected },
      })),
  },
  sectionDialogState: {
    isOpen: false,
    type: "",
    setIsOpen: (isOpen) =>
      set((state) => ({
        sectionDialogState: { ...state.sectionDialogState, isOpen },
      })),
    setOpenAndType: (isOpen, type) =>
      set((state) => ({
        sectionDialogState: { ...state.sectionDialogState, isOpen, type },
      })),
  },
  deleteSectionDialogState: {
    isOpen: false,
    id: undefined,
    setIsOpen: (isOpen) =>
      set((state) => ({
        deleteSectionDialogState: { ...state.deleteSectionDialogState, isOpen },
      })),
    setOpenAndId: (isOpen, id) =>
      set((state) => ({
        deleteSectionDialogState: {
          ...state.deleteSectionDialogState,
          isOpen,
          id,
        },
      })),
  },
  fieldEditor: {
    isOpen: false,
    setIsOpen: (isOpen) =>
      set((state) => ({
        fieldEditor: { ...state.fieldEditor, isOpen },
      })),
    values: {},
    setValues: (values) =>
      set((state) => ({
        fieldEditor: { ...state.fieldEditor, values },
      })),
    errors: {},
    setErrors: (errors) =>
      set((state) => ({
        fieldEditor: { ...state.fieldEditor, errors },
      })),
    action: Actions.ADD_FIELD,
    setAction: (action) =>
      set((state) => ({
        fieldEditor: { ...state.fieldEditor, action },
      })),
    currentField: undefined,
    setCurrentField: (currentField) =>
      set((state) => ({
        fieldEditor: { ...state.fieldEditor, currentField },
      })),
  },
}));

export default useEditorState;
