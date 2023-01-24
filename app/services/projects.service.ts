import { buildApiLink } from "~/constants";
import type { ProjectRawType, ProjectType } from "~/interfaces/projects.type";

export type GetProjectsType = (token: string) => Promise<Array<ProjectType>>;

/**
 * Fetches all projects from the API for the logged user.
 *
 * @param token Access token
 * @returns Array of projects
 * @author Mandeep Singh <sonomandeep@gmail.com>
 */
export const getProjects: GetProjectsType = async (token) => {
  try {
    const response = await fetch(buildApiLink("/projects"), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const projects: ProjectRawType[] = await response.json();
    console.log({ projects });
    return projects.map((project: ProjectRawType) => ({
      id: project.id,
      physicalName: project.physical_name,
      logicalName: project.logical_name,
      logo: project.logo,
      admins: project.admins,
    }));
  } catch (error) {
    console.log({ message: `getProjects: ${token}`, error });
    throw error;
  }
};
