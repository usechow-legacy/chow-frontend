import { create } from "zustand";
import type { ProjectType } from "~/interfaces/projects.type";

type ProjectState = {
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
}));

export default useProjectState;
