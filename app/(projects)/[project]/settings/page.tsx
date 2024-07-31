import { getProjectByPhysicalName } from "@/actions/projects.actions";
import { getApiKeys } from "@/actions/settings.actions";
import Heading from "@/components/ui/heading";
import { Separator } from "@/components/ui/separator";
import { ApiKey } from "@/lib/entities/api-key.entity";
import { Project } from "@/lib/entities/project.entity";
import { LogoSettings } from "./components/logo-settings";
import { SettingsForm } from "./components/settings-form";
import { ApiKeyTable } from "./components/api-key-table";
import { columns } from "./components/api-key-columns";

export default async function Settings({ params }: { params: { project: string } }) {
  const project = (await getProjectByPhysicalName(params.project)).data as Project;
  const apiKeys = (await getApiKeys(project.physicalName)).data as Array<ApiKey>;

  return (
    <div className="flex flex-col items-center w-full h-full py-4">
      <div className="w-[576px] space-y-8">
        <Heading>Project Settings</Heading>
        <LogoSettings project={project} />
        <SettingsForm project={project} />

        <Separator />

        <div className="space-y-4">
          <Heading>API Keys</Heading>
          <ApiKeyTable columns={columns} data={apiKeys as unknown as Array<ApiKey>} />
        </div>
      </div>
    </div>
  );
}
