import { Link } from "@remix-run/react";
import { IoAddOutline, IoSettingsOutline } from "react-icons/io5";
import { routes } from "~/constants";
import SectionModel from "./model";

type Props = {
  label: string;
  section: number;
  models: Array<{ id: number; label: string; active: boolean }>;
};

export default function EditorSection({ label, section, models }: Props) {
  return (
    <div>
      <div className="flex flex-row items-center justify-between">
        <h4 className="font-medium">{label}</h4>
        <div className="flex flex-row items-center space-x-2">
          <IoSettingsOutline size={16} className="cursor-pointer" />
          <Link to={routes.editor.models.buildAddModelUri(section)}>
            <IoAddOutline size={20} className="cursor-pointer" />
          </Link>
        </div>
      </div>
      <div className="h-3" />
      <div className="space-y-1">
        {models.map(({ id, label, active }) => (
          <SectionModel key={id} label={label} active={active} />
        ))}
      </div>
    </div>
  );
}
