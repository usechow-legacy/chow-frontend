import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Project } from "@/lib/entities/project.entity";
import { PlusIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="relative border-muted overflow-clip">
      <Link href={`/${project.physicalName}`}>
        <CardHeader>
          <CardTitle className="w-16">
            <AspectRatio ratio={16 / 9}>
              <Image
                src={project.logo.path}
                alt={project.logicalName}
                fill
                sizes="100%"
                className="rounded-md object-contain"
              />
            </AspectRatio>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-row items-baseline space-x-2">
            <h2 className="font-medium tracking-tight">
              {project.logicalName}
            </h2>
            <span className="text-xs text-muted-foreground">
              #{project.physicalName}
            </span>
          </div>
          <div className="flex flex-row justify-between items-center">
            <div className="px-2 py-0.5 bg-chow rounded text-xs font-medium">
              Free
            </div>
            <div className="flex flex-row items-center">
              <Button disabled variant="ghost" size="icon">
                <PlusIcon />
              </Button>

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
    </Card>
  );
}
