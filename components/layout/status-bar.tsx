import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Admin } from "@/lib/entities/admin.entity";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CaretSortIcon } from "@radix-ui/react-icons";
import { Project } from "@/lib/entities/project.entity";

type Props = {
  project: string;
  admin: Admin;
  projects: Array<Project>;
};

export default function StatusBar({ project, admin, projects = [] }: Props) {
  console.log(project);
  return (
    <div className="flex flex-row items-center justify-between h-16 px-4 border-b border-b-tertiary">
      <div className="flex flex-row items-center space-x-4">
        <Image src={"/logo.png"} alt="Chow logo" width={24} height={24} />

        <Select defaultValue={project}>
          <SelectTrigger className="border-none space-x-2">
            <SelectValue placeholder="Project" />
            <CaretSortIcon className="h-4 w-4 text-dark-gray" />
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
