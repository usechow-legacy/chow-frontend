import { Link } from "@remix-run/react";
import type { SectionType } from "~/interfaces/models/section.type";
import EditorChip from "./editor/chip/chip";
import EditorSection from "./editor/section/section";
import { routes } from "~/constants";

type Props = { title: string; sections: Array<SectionType> };

export default function ModelsSidebar({ title, sections }: Props) {
  return (
    <div className="h-full px-4 border-r pt-7 border-r-gray-94">
      <h3 className="font-semibold leading-none text-black">Editor</h3>
      <div className="h-3" />
      <EditorChip />
      <div className="h-6" />
      <div className="flex flex-col w-full">
        {sections.map(({ id, logical_name, models }) => (
          <>
            <EditorSection
              key={id}
              section={id}
              label={logical_name}
              models={models}
            />
            <div className="w-full h-px my-6 bg-gray-94" />
          </>
        ))}
        <Link
          to={routes.editor.sections.buildAddSectionUri()}
          className="py-1 text-center transition-colors bg-white border rounded border-gray-94 hover:bg-gray-94 hover:bg-opacity-50"
        >
          Crea sezione
        </Link>
      </div>
    </div>
  );
}
