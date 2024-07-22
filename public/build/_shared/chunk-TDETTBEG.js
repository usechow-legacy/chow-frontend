import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { actions_constants_default } from "/build/_shared/chunk-JVB3PO4V.js";
import { create } from "/build/_shared/chunk-WBSKMFFV.js";

// app/store/editor.store.ts
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/store/editor.store.ts",
  );
  import.meta.hot.lastModified = "1709203020634.6184";
}
const useEditorState = create((set) => ({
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
    id: void 0,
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
    action: void 0,
    setAction: (action) =>
      set((state) => ({
        modelDialogState: { ...state.modelDialogState, action },
      })),
    section: void 0,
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
    model: void 0,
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
    action: actions_constants_default.ADD_FIELD,
    setAction: (action) =>
      set((state) => ({
        fieldEditor: { ...state.fieldEditor, action },
      })),
    currentField: void 0,
    setCurrentField: (currentField) =>
      set((state) => ({
        fieldEditor: { ...state.fieldEditor, currentField },
      })),
  },
}));
const editor_store_default = useEditorState;

export { editor_store_default };
//# sourceMappingURL=/build/_shared/chunk-TDETTBEG.js.map
