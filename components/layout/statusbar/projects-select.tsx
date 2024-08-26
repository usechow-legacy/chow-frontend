"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Project } from "@/lib/entities/project.entity";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProjectsSelect({ projects }: { projects: Array<Project> }) {
  const params = useParams<{ project: string }>();
  const router = useRouter();
  const [value, setValue] = useState<string>(params.project || "");

  useEffect(() => {
    setValue(params.project);
  }, [params.project]);

  if (!params.project) {
    return null;
  }

  return (
    <Select
      defaultValue={params.project}
      value={value}
      onValueChange={(current) => {
        setValue(current);
        router.push(`/${current}/models`);
      }}
    >
      <SelectTrigger className="w-64">
        <SelectValue placeholder="Project" />
      </SelectTrigger>
      <SelectContent>
        {projects.map((project) => (
          <SelectItem key={project.physicalName} value={project.physicalName}>
            <div className="flex flex-row items-center justify-center space-x-2">
              <img src={project?.logo?.path} alt={project.logicalName} className="object-contain h-4 aspect-video" />
              <span>{project.logicalName}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
