import { getProjects } from "@/actions/projects.actions";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import ProjectsSelect from "./projects-select";

export default async function Statusbar() {
  const projects = await getProjects();
  const currentProject = projects.data?.find(
    (project) => project.physicalName === "acme_project"
  );

  return (
    <div className="flex flex-row items-center justify-between px-4 py-3 border-b border-muted">
      <div className="flex flex-row items-center space-x-6">
        <Link href="/" className="font-semibold tracking-tighter scroll-m-20">
          chow
        </Link>

        {projects.data && projects.data.length > 1 && (
          <ProjectsSelect projects={projects.data} />
        )}
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Avatar>
            <AvatarImage src="" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuItem>Logout</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
