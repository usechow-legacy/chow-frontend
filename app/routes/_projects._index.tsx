import type { ActionFunction, LoaderFunction, MetaFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import AddProjectDialog from "~/components/projects/add-project.dialog";
import ProjectCard from "~/components/projects/project-card";
import { Button } from "~/components/ui/button";
import Actions from "~/constants/actions.constants";
import type { ProjectType } from "~/interfaces/projects.type";
import { addProject, getProjects } from "~/services/projects.service";
import useProjectState from "~/store/project.store";
import { getAccessTokenAndPayload } from "~/utils/session.server";
import constants from "~/constants";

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

      return response;
    }

    default:
      throw new Error("Invalid action");
  }
};

const stripePromise = loadStripe(constants.payments.publicKey);

export default function Index() {
  const { projects } = useLoaderData<LoaderDataType>();
  const { setProjects, projectDialogState } = useProjectState((state) => state);

  useEffect(() => {
    if (setProjects) {
      setProjects(projects);
    }
  }, [projects, setProjects]);

  return (
    <div className="flex flex-col h-full px-4 py-4 space-y-4">
      <div className="flex flex-row items-center justify-between">
        <h1 className="font-semibold">I tuoi progetti</h1>
        <Button
          onClick={() => {
            projectDialogState.setIsOpen(true);
          }}
        >
          Crea un progetto
        </Button>
      </div>

      {projects.length === 0 ? (
        <div className="flex items-center justify-center flex-1 w-full">
          <p>Non hai ancora creato nessun progetto.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4 2xl:grid-cols-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}

      <Elements stripe={stripePromise}>
        <AddProjectDialog />
      </Elements>
    </div>
  );
}
