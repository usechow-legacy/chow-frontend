import { Link } from "@remix-run/react";
import type { ProjectType } from "~/interfaces/projects.type";
import useProjectState from "~/store/project.store";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { PlusIcon } from "@radix-ui/react-icons";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

type Props = {
  project: ProjectType;
};

export default function ProjectCard({ project }: Props) {
  const { inviteDialogState } = useProjectState((state) => state);

  return (
    <Link to={`${project.physicalName}/models/content`}>
      <Card>
        <CardHeader>
          <CardTitle>
            <img src={project.logo.path} alt={project.logicalName} className="h-10" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-row items-baseline space-x-2">
            <h4 className="text-2xl font-semibold tracking-tight scroll-m-20">{project.logicalName}</h4>
            <span className="text-sm text-muted-foreground">#{project.physicalName}</span>
          </div>
          <div className="flex flex-row items-center justify-between">
            <Badge className="shadow-none bg-accent text-zinc-900 hover:bg-accent hover:text-zinc-900">
              Professional
            </Badge>
            <div className="flex flex-row items-center space-x-2">
              <Button
                variant="outline"
                size="icon"
                onClick={(event) => {
                  event.preventDefault();
                  inviteDialogState.setProject(project);
                  inviteDialogState.setIsOpen(true);
                }}
              >
                <PlusIcon />
              </Button>
              <div>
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
      </Card>
    </Link>
  );
}
