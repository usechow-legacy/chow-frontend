import type {
  ActionFunction,
  LoaderFunction,
  MetaFunction,
} from "@remix-run/node";
import { json, redirect } from "@remix-run/node";
import { useLoaderData, useNavigate, useSearchParams } from "@remix-run/react";
import { useEffect } from "react";
import Button from "~/components/core/button";
import AddProjectDialog from "~/components/projects/dialogs/addProjectDialog";
import ProjectCard from "~/components/projects/projectCard";
import Actions from "~/constants/actions.constants";
import type { ProjectType } from "~/interfaces/projects.type";
import { addProject, getProjects } from "~/services/projects.service";
import useProjectState from "~/store/project.store";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type LoaderDataType = {
  url: string;
  projects: ProjectType[];
};

export const meta: MetaFunction = () => [
  {
    title: "Projects | Chow",
  },
];

export const loader: LoaderFunction = async ({ request }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const projects = await getProjects(accessToken);

  return json<LoaderDataType>({ url: new URL(request.url).pathname, projects });
};

export const action: ActionFunction = async ({ request }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const body = await request.formData();
  const action = body.get("action");

  switch (action) {
    case Actions.ADD_PROJECT: {
      const response = await addProject(accessToken, body);

      if (response.success) {
        return redirect("/");
      }

      return response;
    }

    default:
      throw new Error("Invalid action");
  }
};

export default function Index() {
  const [searchParams] = useSearchParams();
  const { url, projects } = useLoaderData<LoaderDataType>();
  const navigate = useNavigate();
  const setProjects = useProjectState((state) => state.setProjects);

  useEffect(() => {
    if (setProjects) {
      setProjects(projects);
    }
  }, [projects, setProjects]);

  return (
    <div className="flex flex-col h-full px-4 py-4 space-y-4">
      <div className="flex flex-row items-center justify-between">
        <h1 className="font-semibold">I tuoi progetti</h1>
        <Button onClick={() => navigate("?action=add_project")}>
          Crea un progetto
        </Button>
      </div>

      {projects.length === 0 ? (
        <div className="flex items-center justify-center flex-1 w-full">
          <p>Non hai ancora creato nessun progetto.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-3 2xl:grid-cols-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}

      {searchParams.get("action") === "add_project" && (
        <AddProjectDialog url={url} />
      )}
    </div>
  );
}
