import { Element3, Layer, Edit2 } from "iconsax-react";
import type { Project } from "~/interfaces/projects/project";
import ActionIcon from "./actionIcon";

type Props = {
  project: Project;
};

export default function Sidebar({ project: { id } }: Props) {
  return (
    <div className="inline-block h-full border-r">
      <div className="flex flex-col mt-4">
        <ActionIcon to={`/${id}`} icon={Element3} />
        <ActionIcon to={`/${id}/data`} icon={Layer} />
        <ActionIcon to={`/${id}/models`} icon={Edit2} />
      </div>
    </div>
  );
}
