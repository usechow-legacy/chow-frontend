import { getProjects } from "@/actions/projects.actions";
import Spinner from "@/components/ui/spinner";
import { redirect } from "next/navigation";

export default async function Page() {
  const projects = await getProjects();

  if (!projects.success || !projects.data) {
    return (
      <div className="w-full h-full flex flex-row items-center justify-center">
        Error occured loading projects, try again later.
      </div>
    );
  }

  if (projects.data.length > 0) {
    redirect(`/${projects.data[0].physicalName}/models`);
  } else {
    redirect("/new-project");
  }

  return (
    <div className="flex w-full h-full items-center justify-center">
      <Spinner />
    </div>
  );
}
