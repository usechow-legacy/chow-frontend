import { Link, useLocation } from "@remix-run/react";
import { routes } from "~/constants";
import type { ModelType } from "~/interfaces/models/model.type";
import SectionModel from "./model";
import { HiOutlineTrash, HiPlus } from "react-icons/hi2";
import Actions from "~/constants/actions.constants";

type Props = {
  label: string;
  section: number;
  models: Array<ModelType>;
  type: "models" | "pages";
  isContent?: boolean;
};

export default function EditorSection({
  label,
  section,
  models,
  type,
  isContent = false,
}: Props) {
  const location = useLocation();

  return (
    <div>
      <div className="flex flex-row items-center justify-between">
        <h4 className="font-medium">{label}</h4>
        {!isContent && (
          <div className="flex flex-row items-center space-x-2">
            <Link to={`?${Actions.DELETE_SECTION}=${type}&id=${section}`}>
              <HiOutlineTrash size={18} className="cursor-pointer" />
            </Link>
            <Link
              to={
                type === "models"
                  ? routes.editor.models.buildAddModelUri(section)
                  : routes.editor.pages.buildAddPageUri(section)
              }
            >
              <HiPlus size={18} className="cursor-pointer" />
            </Link>
          </div>
        )}
      </div>
      <div className="h-3" />
      <div className="flex flex-col space-y-2">
        {models &&
          models.map(({ id, logical_name, physical_name }) => (
            <SectionModel
              key={id}
              label={logical_name}
              slug={_getSlug(type, location.pathname, physical_name)}
            />
          ))}
      </div>
    </div>
  );
}

const _getSlug = (
  type: "models" | "pages",
  pathname: string,
  physicalName: string
) => {
  const splittedPathname = pathname.split("/");

  if (type === "models") {
    return `${splittedPathname[0]}/${splittedPathname[1]}/${splittedPathname[2]}/${splittedPathname[3]}/${physicalName}`;
  } else {
    return `${splittedPathname[0]}/${splittedPathname[1]}/${splittedPathname[2]}/${physicalName}`;
  }
};
