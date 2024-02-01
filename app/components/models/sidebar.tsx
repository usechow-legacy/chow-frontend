import type { SectionType } from "~/interfaces/models/section.type";
import EditorChip from "./editor/chip/chip";
import EditorSection from "./editor/section/section";
import useEditorState from "~/store/editor.store";

type Props = {
  title: string;
  sections: Array<SectionType>;
  type: "models" | "pages";
  isContent?: boolean;
};

export default function ModelsSidebar({
  title,
  sections,
  type,
  isContent = false,
}: Props) {
  const { sectionDialogState } = useEditorState((state) => state);

  return (
    <div className="h-full px-4 border-r pt-7 border-r-gray-94 w-96">
      <h3 className="font-semibold leading-none text-black">{title}</h3>
      <div className="h-3" />
      {type === "models" && <EditorChip type={type} />}
      <div className="h-6" />
      <div className="flex flex-col w-full">
        {sections
          .filter((section) => section.section_for === type.slice(0, -1))
          .map(({ id, logical_name, content }) => (
            <div key={id}>
              <EditorSection
                section={id}
                label={logical_name}
                models={content}
                type={type}
                isContent={isContent}
              />
              <div className="w-full h-px my-6 bg-gray-94" />
            </div>
          ))}
        {!isContent && (
          <button
            onClick={() => sectionDialogState.setOpenAndType(true, type)}
            className="py-1 text-center transition-colors bg-white border rounded border-gray-94 hover:bg-gray-94 hover:bg-opacity-50"
          >
            Crea sezione
          </button>
        )}
      </div>
    </div>
  );
}
