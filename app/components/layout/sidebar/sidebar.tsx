import type { ProjectType } from "~/interfaces/projects.type";
import { NavLink } from "@remix-run/react";
import { Button } from "~/components/ui/button";
import { Component2Icon, GearIcon, ImageIcon, StackIcon } from "@radix-ui/react-icons";
import { Tooltip, TooltipContent, TooltipTrigger } from "~/components/ui/tooltip";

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
              <Tooltip>
                <TooltipTrigger>
                  <Button asChild size="icon" variant="ghost" className={`p-2 ${isActive && "bg-zinc-100"}`}>
                    <Component2Icon />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>Models</p>
                </TooltipContent>
              </Tooltip>
            )}
          </NavLink>

          <NavLink to={`/${project.physicalName}/pages`} onClick={(event) => event.preventDefault()}>
            {({ isActive }) => (
              <Tooltip>
                <TooltipTrigger>
                  <Button
                    asChild
                    size="icon"
                    variant="ghost"
                    className={`p-2 cursor-not-allowed ${isActive && "bg-zinc-100"}`}
                    disabled
                  >
                    <StackIcon />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>Pages - Coming Soon</p>
                </TooltipContent>
              </Tooltip>
            )}
          </NavLink>

          <NavLink to={`/${project.physicalName}/media`}>
            {({ isActive }) => (
              <Tooltip>
                <TooltipTrigger>
                  <Button asChild size="icon" variant="ghost" className={`p-2 ${isActive && "bg-zinc-100"}`}>
                    <ImageIcon />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>Media</p>
                </TooltipContent>
              </Tooltip>
            )}
          </NavLink>
        </div>

        <div className="flex flex-col">
          <NavLink to={`/${project.physicalName}/settings`}>
            {({ isActive }) => (
              <Tooltip>
                <TooltipTrigger>
                  <Button asChild size="icon" variant="ghost" className={`p-2 ${isActive && "bg-zinc-100"}`}>
                    <GearIcon />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>Settings</p>
                </TooltipContent>
              </Tooltip>
            )}
          </NavLink>
        </div>
      </div>
    </div>
  );
}
