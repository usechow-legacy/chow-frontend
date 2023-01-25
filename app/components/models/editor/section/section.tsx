import { Link } from "@remix-run/react";
import { IoAddOutline, IoSettingsOutline } from "react-icons/io5";
import { routes } from "~/constants";
import type { ModelType } from "~/interfaces/models/model.type";
import SectionModel from "./model";

type Props = {
  label: string;
  section: number;
  models: Array<ModelType>;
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
      <div className="flex flex-col space-y-2">
        {models &&
          models.map(({ id, logical_name, physical_name }) => (
            <SectionModel key={id} label={logical_name} slug={physical_name} />
          ))}
      </div>
    </div>
  );
}
