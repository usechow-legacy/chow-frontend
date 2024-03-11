import { useLocation } from "@remix-run/react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { SectionType } from "~/interfaces/models/section.type";
import EditorChip from "./editor/chip/chip";
import useEditorState from "~/store/editor.store";
import SectionModel from "./editor/section/model";
import { Muted } from "../typography";
import { Button } from "../ui/button";
import { PlusIcon } from "@radix-ui/react-icons";
import Actions from "~/constants/actions.constants";

type Props = {
  title: string;
  sections: Array<SectionType>;
  type: "models" | "pages";
  isContent?: boolean;
};

export default function ModelsSidebar({ title, sections, type, isContent = false }: Props) {
  const location = useLocation();
  const { modelDialogState } = useEditorState((state) => state);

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
              <Accordion type="single" collapsible>
                <AccordionItem value={`item-${id}`} className="border-none">
                  <AccordionTrigger className="py-2 hover:no-underline">
                    <div className="flex flex-row items-center">
                      <span>{logical_name}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    {content ? (
                      content.map((section) => (
                        <SectionModel
                          key={section.id}
                          label={section.logical_name}
                          slug={_getSlug(type, location.pathname, section.physical_name)}
                        />
                      ))
                    ) : (
                      <div className="flex items-center justify-center">
                        <Muted>Nessun modello presente</Muted>
                      </div>
                    )}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          ))}
        {!isContent && (
          <Button
            variant="secondary"
            size="sm"
            className="mt-2 gap-x-1"
            onClick={() => modelDialogState.setIsOpenAndAction(true, Actions.ADD_MODEL)}
          >
            <PlusIcon />
            Aggiungi un modello
          </Button>
        )}
      </div>
    </div>
  );
}

const _getSlug = (type: "models" | "pages", pathname: string, physicalName: string) => {
  const splittedPathname = pathname.split("/");

  if (type === "models") {
    return `${splittedPathname[0]}/${splittedPathname[1]}/${splittedPathname[2]}/${splittedPathname[3]}/${physicalName}`;
  } else {
    return `${splittedPathname[0]}/${splittedPathname[1]}/${splittedPathname[2]}/${physicalName}`;
  }
};
