import {
  Element3,
  Layer,
  Edit2,
  Cloud,
  Image,
  Profile2User,
  Setting2,
} from "iconsax-react";
import type { Project } from "~/interfaces/projects/project";
import ActionIcon from "./actionIcon";

type Props = {
  project: Project;
};

export default function Sidebar({ project: { id } }: Props) {
  return (
    <div className="inline-block h-full border-r border-gray-94">
      <div className="flex flex-col justify-between h-full">
        <div className="flex flex-col mt-4">
          <ActionIcon to={`/projects/${id}/`} icon={Element3} />
          <ActionIcon to={`/projects/${id}/models`} icon={Layer} />
          <ActionIcon to={`/projects/${id}/content`} icon={Edit2} />
          <ActionIcon to={`/projects/${id}/handlers`} icon={Cloud} />
          <ActionIcon to={`/projects/${id}/media`} icon={Image} />
          <ActionIcon to={`/projects/${id}/users`} icon={Profile2User} />
        </div>
        <div className="flex flex-col mb-4">
          <ActionIcon to={`/projects/${id}/settings`} icon={Setting2} />
        </div>
      </div>
    </div>
  );
}
