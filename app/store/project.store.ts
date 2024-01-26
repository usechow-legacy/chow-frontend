import { create } from "zustand";
import type { DialogState } from "~/interfaces/core.type";
import type { ProjectType } from "~/interfaces/projects.type";

type ProjectState = {
  projectDialogState: DialogState;
  projects: Array<ProjectType>;
  activeProject: ProjectType | null;
  setProjects: (projects: Array<ProjectType>) => void;
  setActiveProject: (project: ProjectType) => void;
};

const useProjectState = create<ProjectState>((set) => ({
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
}));

export default useProjectState;
