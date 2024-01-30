import { useLocation } from "@remix-run/react";
import type { ModelType } from "~/interfaces/models/model.type";
import SectionModel from "./model";
import { HiOutlineTrash, HiPlus } from "react-icons/hi2";
import useEditorState from "~/store/editor.store";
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
  const { deleteSectionDialogState, modelDialogState } = useEditorState(
    (state) => state
  );

  return (
    <div>
      <div className="flex flex-row items-center justify-between">
        <h4 className="font-medium">{label}</h4>
        {!isContent && (
          <div className="flex flex-row items-center space-x-2">
            <HiOutlineTrash
              size={18}
              className="cursor-pointer"
              onClick={() =>
                deleteSectionDialogState.setOpenAndId(true, section)
              }
            />

            <HiPlus
              size={18}
              className="cursor-pointer"
              onClick={() =>
                modelDialogState.setIsOpenAndSection(
                  true,
                  section,
                  Actions.ADD_MODEL
                )
              }
            />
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
