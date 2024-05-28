import { Link } from "@remix-run/react";
import type { ProjectType } from "~/interfaces/projects.type";
import useProjectState from "~/store/project.store";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { PlusIcon } from "@radix-ui/react-icons";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Heading, Muted } from "../typography";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

type Props = {
  project: ProjectType;
};

export default function ProjectCard({ project }: Props) {
  const { inviteDialogState } = useProjectState((state) => state);

  return (
    <Card className="relative border-muted overflow-clip">
      <Link to={`${project.physicalName}/models/content`}>
        <CardHeader>
          <CardTitle>
            <img src={project.logo.path} alt={project.logicalName} className="h-10" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-row items-baseline space-x-2">
            <Heading>{project.logicalName}</Heading>
            <Muted>#{project.physicalName}</Muted>
          </div>
          <div className="flex flex-row items-center justify-between">
            <Badge className="shadow-none bg-chow text-zinc-900 hover:bg-accent hover:text-zinc-900">
              Professional
            </Badge>
            <div className="flex flex-row items-center space-x-1">
              <Tooltip>
                <TooltipTrigger>
                  <Button
                    disabled
                    variant="ghost"
                    size="icon"
                    onClick={(event) => {
                      event.preventDefault();
                      inviteDialogState.setProject(project);
                      inviteDialogState.setIsOpen(true);
                    }}
                  >
                    <PlusIcon />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom">
                  <p>Invite members - Coming Soon</p>
                </TooltipContent>
              </Tooltip>
              <div className="flex flex-row -space-x-1.5">
                {project.admins.map((admin) => (
                  <Avatar key={admin.id}>
                    <AvatarImage src={undefined} />
                    <AvatarFallback>
                      {admin.firstname.charAt(0)}
                      {admin.lastname.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Link>

      {!project.active && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted/50">
          {/* <Button variant="outline">Azione necessaria</Button> */}
        </div>
      )}
    </Card>
  );
}
