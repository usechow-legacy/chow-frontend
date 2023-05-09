import { Link, useLocation } from "@remix-run/react";
import { routes } from "~/constants";
import type { ModelType } from "~/interfaces/models/model.type";
import SectionModel from "./model";
import { HiOutlineCog6Tooth, HiPlus } from "react-icons/hi2";

type Props = {
  label: string;
  section: number;
  models: Array<ModelType>;
};

export default function EditorSection({ label, section, models }: Props) {
  const location = useLocation();

  return (
    <div>
      <div className="flex flex-row items-center justify-between">
        <h4 className="font-medium">{label}</h4>
        <div className="flex flex-row items-center space-x-2">
          <HiOutlineCog6Tooth size={16} className="cursor-pointer" />
          <Link to={routes.editor.models.buildAddModelUri(section)}>
            <HiPlus size={18} className="cursor-pointer" />
          </Link>
        </div>
      </div>
      <div className="h-3" />
      <div className="flex flex-col space-y-2">
        {models &&
          models.map(({ id, logical_name, physical_name }) => (
            <SectionModel
              key={id}
              label={logical_name}
              slug={_getSlug(location.pathname, physical_name)}
            />
          ))}
      </div>
    </div>
  );
}

const _getSlug = (pathname: string, physicalName: string) => {
  const splittedPathname = pathname.split("/");

  return `${splittedPathname[0]}/${splittedPathname[1]}/${splittedPathname[2]}/${splittedPathname[3]}/${splittedPathname[4]}/${physicalName}`;
};
