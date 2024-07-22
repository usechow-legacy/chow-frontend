import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { create } from "/build/_shared/chunk-WBSKMFFV.js";

// app/store/project.store.ts
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/store/project.store.ts",
  );
  import.meta.hot.lastModified = "1709158991133.4543";
}
const useProjectState = create((set) => ({
  projects: [],
  activeProject: null,
  setProjects: (projects) => set({ projects }),
  setActiveProject: (project) => set({ activeProject: project }),
  projectDialogState: {
    isOpen: false,
    setIsOpen: (isOpen) =>
      set((state) => ({
        projectDialogState: { ...state.projectDialogState, isOpen },
      })),
  },
  inviteDialogState: {
    isOpen: false,
    setIsOpen: (isOpen) =>
      set((state) => ({
        inviteDialogState: { ...state.inviteDialogState, isOpen },
      })),
    project: void 0,
    setProject(project) {
      set((state) => ({
        inviteDialogState: { ...state.inviteDialogState, project },
      }));
    },
  },
}));
const project_store_default = useProjectState;

export { project_store_default };
//# sourceMappingURL=/build/_shared/chunk-TXTFUIFL.js.map
