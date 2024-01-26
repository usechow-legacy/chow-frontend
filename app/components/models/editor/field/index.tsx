import { HiOutlineCog6Tooth } from "react-icons/hi2";
import Actions from "~/constants/actions.constants";
import { getFieldType } from "~/data/fields.data";
import type { FieldType } from "~/interfaces/fields/field.type";
import useEditorState from "~/store/editor.store";

type Props = {
  id: number;
  logicalName: string;
  physicalName: string;
  description: string;
  type: number;
  field?: FieldType;
};

export default function Field({
  id,
  logicalName,
  physicalName,
  description,
  type,
  field,
}: Props) {
  const { fieldEditor, selectFieldType } = useEditorState((state) => state);
  return (
    <div
      onClick={() => {
        fieldEditor.setAction(Actions.EDIT_FIELD);
        fieldEditor.setCurrentField(field);
        fieldEditor.setValues({ ...fieldEditor.values, ...field });
        selectFieldType.setSelected(type);
        fieldEditor.setIsOpen(true);
      }}
      className="flex flex-row items-center justify-between w-full px-4 py-4 transition-colors rounded-lg cursor-pointer hover:bg-gray-94 hover:bg-opacity-50"
    >
      <div className="flex flex-row w-2/6">
        <div className="flex items-center justify-center w-10 h-10 border-l-2 rounded bg-gray-94 border-primary">
          {getFieldType({ type }).icon}
        </div>
        <div className="w-4" />
        <div className="flex flex-row items-center">
          <div className="flex flex-row items-baseline space-x-2">
            <h2 className="text-black">{logicalName}</h2>
            <h4 className="text-sm text-gray-84">{`#${physicalName}`}</h4>
          </div>
        </div>
      </div>

      <div className="w-1/6">
        <p className="inline-block px-2 py-1 text-xs text-black rounded bg-gray-94">
          {getFieldType({ type }).label}
        </p>
      </div>

      <div className="w-3/6">
        <p className="text-left text-black text-opacity-70">{description}</p>
      </div>

      <div>
        <HiOutlineCog6Tooth />
      </div>
    </div>
  );
}
