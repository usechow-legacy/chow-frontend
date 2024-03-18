import { HiOutlineCog6Tooth } from "react-icons/hi2";
import { Muted, Paragraph } from "~/components/typography";
import { Badge } from "~/components/ui/badge";
import Actions from "~/constants/actions.constants";
import { getFieldType } from "~/data/fields.data";
import type { FieldType } from "~/interfaces/fields/field.type";
import { ModelType } from "~/interfaces/models/model.type";
import useEditorState from "~/store/editor.store";

type Props = {
  model: ModelType;
  logicalName: string;
  physicalName: string;
  description: string;
  type: number;
  field?: FieldType;
};

export default function Field({ model, logicalName, physicalName, description, type, field }: Props) {
  const { fieldEditor, selectFieldType } = useEditorState((state) => state);
  return (
    <div
      onClick={() => {
        fieldEditor.setAction(Actions.EDIT_FIELD);
        fieldEditor.setCurrentField(field);
        fieldEditor.setValues({ ...fieldEditor.values, ...field });
        selectFieldType.setSelected(type);
        fieldEditor.setModel(model);
        fieldEditor.setIsOpen(true);
      }}
      className="flex flex-row items-center justify-between w-full px-4 py-4 transition-colors rounded-lg cursor-pointer hover:bg-zinc-50 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
    >
      <div className="flex flex-row w-2/6">
        <div className="flex items-center justify-center w-10 h-10 border-l-2 rounded bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50 border-chow">
          {getFieldType({ type }).icon}
        </div>
        <div className="w-4" />
        <div className="flex flex-row items-center">
          <div className="flex flex-row items-baseline space-x-2">
            <Paragraph>{logicalName}</Paragraph>
            <Muted>{`#${physicalName}`}</Muted>
          </div>
        </div>
      </div>

      <div className="w-1/6">
        <Badge variant="secondary">{getFieldType({ type }).label}</Badge>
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
