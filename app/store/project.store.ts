import { create } from "zustand";
import type { DialogState } from "~/interfaces/core.type";
import type { ProjectType } from "~/interfaces/projects.type";

type ProjectState = {
  projects: Array<ProjectType>;
  activeProject: ProjectType | null;
  setProjects: (projects: Array<ProjectType>) => void;
  setActiveProject: (project: ProjectType) => void;
  projectDialogState: DialogState;
  inviteDialogState: DialogState & {
    project?: ProjectType;
    setProject: (project: ProjectType) => void;
  };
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
  inviteDialogState: {
    isOpen: false,
    setIsOpen: (isOpen) =>
      set((state) => ({
        inviteDialogState: { ...state.inviteDialogState, isOpen },
      })),
    project: undefined,
    setProject(project) {
      set((state) => ({
        inviteDialogState: { ...state.inviteDialogState, project },
      }));
    },
  },
}));

export default useProjectState;
