import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Admin } from "@/lib/entities/admin.entity";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Project } from "@/lib/entities/project.entity";

type Props = {
  project: string;
  admin: Admin;
  projects: Array<Project>;
};

export default function StatusBar({ project, admin, projects = [] }: Props) {
  return (
    <div className="flex flex-row items-center justify-between h-16 px-4 border-b border-b-tertiary">
      <div className="flex flex-row items-center space-x-4">
        <div className="size-8">
          <div className="size-8 flex items-center justify-center">
            <Image src={"/logo.png"} alt="Chow logo" width={24} height={24} />
          </div>
        </div>

        <Select defaultValue={project}>
          <SelectTrigger className="bg-transparent border-none space-x-4">
            <SelectValue placeholder="Project" />
          </SelectTrigger>
          <SelectContent>
            {projects.map((project) => (
              <SelectItem key={project.id} value={project.physicalName}>
                {project.logicalName}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <Avatar>
          <AvatarImage src="" />
          <AvatarFallback>{`${admin.firstname.charAt(0)}${admin.lastname.charAt(0)}`}</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}
