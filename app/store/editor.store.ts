import { create } from "zustand";
import Actions from "~/constants/actions.constants";
import type { DialogState } from "~/interfaces/core.type";
import type { FieldType } from "~/interfaces/fields/field.type";
import type { ModelType } from "~/interfaces/models/model.type";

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
  modelDialogState: DialogState & {
    action: Actions.ADD_MODEL | Actions.EDIT_MODEL | Actions.ADD_PAGE | Actions.EDIT_PAGE | undefined;
    setAction: (
      action: Actions.ADD_MODEL | Actions.EDIT_MODEL | Actions.ADD_PAGE | Actions.EDIT_PAGE | undefined,
    ) => void;
    section: number | undefined;
    setSection: (section: number | undefined) => void;
    setIsOpenAndAction: (isOpen: boolean, action: Actions.ADD_MODEL | Actions.EDIT_MODEL | undefined) => void;
    setIsOpenAndSection: (
      isOpen: boolean,
      section: number | undefined,
      action: Actions.ADD_MODEL | Actions.EDIT_MODEL | Actions.ADD_PAGE | Actions.EDIT_PAGE | undefined,
    ) => void;
    model: ModelType | undefined;
    setIsOpenAndSectionAndModel: (
      isOpen: boolean,
      section: number | undefined,
      action: Actions.ADD_MODEL | Actions.EDIT_MODEL | Actions.ADD_PAGE | Actions.EDIT_PAGE | undefined,
      model: ModelType | undefined,
    ) => void;
  };
  fieldEditor: DialogState & {
    values: { [key: string]: unknown };
    setValues: (values: { [key: string]: unknown }) => void;
    errors: { [key: string]: string };
    setErrors: (errors: { [key: string]: string }) => void;
    action: Actions.ADD_FIELD | Actions.EDIT_FIELD;
    setAction: (action: Actions.ADD_FIELD | Actions.EDIT_FIELD) => void;
    modelId: number | undefined;
    setModelId: (modelId: number | undefined) => void;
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
  modelDialogState: {
    isOpen: false,
    setIsOpen: (isOpen) =>
      set((state) => ({
        modelDialogState: { ...state.modelDialogState, isOpen },
      })),
    action: undefined,
    setAction: (action) =>
      set((state) => ({
        modelDialogState: { ...state.modelDialogState, action },
      })),
    setIsOpenAndAction: (isOpen, action) =>
      set((state) => ({
        modelDialogState: { ...state.modelDialogState, isOpen, action },
      })),
    section: undefined,
    setSection: (section) =>
      set((state) => ({
        modelDialogState: { ...state.modelDialogState, section },
      })),
    setIsOpenAndSection: (isOpen, section, action) =>
      set((state) => ({
        modelDialogState: {
          ...state.modelDialogState,
          isOpen,
          section,
          action,
        },
      })),
    model: undefined,
    setIsOpenAndSectionAndModel: (isOpen, section, action, model) =>
      set((state) => ({
        modelDialogState: {
          ...state.modelDialogState,
          isOpen,
          section,
          action,
          model,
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
    modelId: undefined,
    setModelId: (modelId) =>
      set((state) => ({
        fieldEditor: { ...state.fieldEditor, modelId },
      })),
    currentField: undefined,
    setCurrentField: (currentField) =>
      set((state) => ({
        fieldEditor: { ...state.fieldEditor, currentField },
      })),
  },
}));

export default useEditorState;
