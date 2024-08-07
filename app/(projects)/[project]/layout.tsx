import { getProjects } from "@/actions/projects.actions";
import Links from "./components/links";

export default async function Layout({ params, children }: { params: { project: string }; children: React.ReactNode }) {
  const projects = await getProjects();

  if (!projects.success || !projects.data) {
    return (
      <div className="w-full h-full flex flex-row items-center justify-center">
        Error occured loading projects, try again later.
      </div>
    );
  }

  return (
    <div className="flex flex-row w-full h-full overflow-hidden no-scrollbar">
      <Links projects={projects.data} current={params.project} />
      {children}
    </div>
  );
}
