import type { ActionFunction, LoaderFunction, MetaFunction } from "@remix-run/node";
import { json, redirect } from "@remix-run/node";
import { useLoaderData, useSearchParams } from "@remix-run/react";
import { useEffect } from "react";
import AddProjectDialog from "~/components/projects/add-project.dialog";
import ProjectCard from "~/components/projects/project-card";
import { useToast } from "~/components/ui/use-toast";
import Actions from "~/constants/actions.constants";
import type { ProjectType } from "~/interfaces/projects.type";
import { Plan } from "~/lib/entities/plan.entity";
import { addProject, getPlans, getProjects } from "~/services/projects.service";
import useProjectState from "~/store/project.store";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type LoaderDataType = {
  url: string;
  projects: ProjectType[];
  plans: Array<Plan>;
};

export const meta: MetaFunction = () => [
  {
    title: "Projects | Chow",
  },
];

export const loader: LoaderFunction = async ({ request }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const projects = await getProjects(accessToken);
  const plans = await getPlans({ token: accessToken });

  if (!plans.success) {
    throw new Error();
  }

  return json<LoaderDataType>({
    url: new URL(request.url).pathname,
    projects,
    plans: plans.data.sort((a, b) => a.id - b.id),
  });
};

export const action: ActionFunction = async ({ request }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const body = await request.formData();
  const action = body.get("action");

  switch (action) {
    case Actions.ADD_PROJECT: {
      const response = await addProject(accessToken, body);
      return redirect(response.data.stripe_url);
    }

    default:
      throw new Error("Invalid action");
  }
};

export default function Index() {
  const { projects, plans } = useLoaderData<LoaderDataType>();
  const { setProjects } = useProjectState((state) => state);
  const { toast } = useToast();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (setProjects) {
      setProjects(projects);
    }
  }, [projects, setProjects]);

  useEffect(() => {
    if (searchParams && searchParams.get("status") === "cancelled") {
      toast({
        title: "Payment unsuccessful",
        description: "The project creation has been canceled.",
        variant: "destructive",
      });
    }
  }, [searchParams]);

  return (
    <div className="flex flex-col h-full px-4 py-4 space-y-4">
      <div className="flex flex-row items-center justify-between">
        <h1 className="font-semibold">Your projects</h1>
        <AddProjectDialog plans={plans} />
      </div>

      {projects.length === 0 ? (
        <div className="flex items-center justify-center flex-1 w-full">
          <p>You haven&apos;t created any projects yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4 2xl:grid-cols-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
