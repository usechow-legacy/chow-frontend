import type { ProjectType } from "~/interfaces/projects.type";
import { NavLink } from "@remix-run/react";
import { Button } from "~/components/ui/button";
import { Component2Icon, GearIcon, ImageIcon, StackIcon } from "@radix-ui/react-icons";

type Props = {
  project: ProjectType;
};

export default function Sidebar({ project }: Props) {
  return (
    <div className="inline-block h-full border-r border-muted">
      <div className="flex flex-col justify-between h-full px-4 py-6">
        <div className="flex flex-col space-y-8">
          <NavLink to={`/${project.physicalName}/models`}>
            {({ isActive }) => (
              <Button asChild size="icon" variant="ghost" className={`p-2 ${isActive && "bg-zinc-100"}`}>
                <Component2Icon />
              </Button>
            )}
          </NavLink>

          <NavLink to={`/${project.physicalName}/pages`}>
            {({ isActive }) => (
              <Button asChild size="icon" variant="ghost" className={`p-2 ${isActive && "bg-zinc-100"}`}>
                <StackIcon />
              </Button>
            )}
          </NavLink>

          <NavLink to={`/${project.physicalName}/media`}>
            {({ isActive }) => (
              <Button asChild size="icon" variant="ghost" className={`p-2 ${isActive && "bg-zinc-100"}`}>
                <ImageIcon />
              </Button>
            )}
          </NavLink>
        </div>

        <div className="flex flex-col">
          <NavLink to={`/${project.physicalName}/settings`}>
            {({ isActive }) => (
              <Button asChild size="icon" variant="ghost" className={`p-2 ${isActive && "bg-zinc-100"}`}>
                <GearIcon />
              </Button>
            )}
          </NavLink>
        </div>
      </div>
    </div>
  );
}
