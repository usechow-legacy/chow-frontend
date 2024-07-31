"use client";
import { updateLogo } from "@/actions/projects.actions";
import Spinner from "@/components/ui/spinner";
import { Project } from "@/lib/entities/project.entity";
import { useState } from "react";

export function LogoSettings({ project }: { project: Project }) {
  const [logoLoading, setLogoLoading] = useState(false);

  async function onLogoChange(event: React.ChangeEvent<HTMLInputElement>) {
    const newLogo = event.target.files?.item(0);
    if (newLogo) {
      setLogoLoading(true);
      const formData = new FormData();
      formData.append("logo", newLogo);
      await updateLogo(project?.physicalName, formData);
      setLogoLoading(false);
    }
  }

  return (
    <div className="space-y-2">
      <div
        className={`relative flex w-full rounded-md cursor-pointer aspect-video bg-muted justify-center ${
          logoLoading && "opacity-50"
        }`}
      >
        <img src={project?.logo.path} alt={project?.logicalName} className="object-contain" />
        <input
          type="file"
          name="logo"
          id="logo"
          className={`absolute inset-0 opacity-0 ${logoLoading ? "cursor-wait" : "cursor-pointer"}`}
          onChange={onLogoChange}
          disabled={logoLoading}
        />

        {logoLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <Spinner variant="secondary" />
          </div>
        )}
      </div>
    </div>
  );
}
