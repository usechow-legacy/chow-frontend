import { useLocation } from "@remix-run/react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { SectionType } from "~/interfaces/models/section.type";
import EditorChip from "./editor/chip/chip";
import useEditorState from "~/store/editor.store";
import SectionModel from "./editor/section/model";
import { Heading, Muted } from "../typography";
import { Button } from "../ui/button";
import { PlusIcon, TrashIcon } from "@radix-ui/react-icons";
import SectionDialog from "./editor/dialogs/section.dialog";
import Actions from "~/constants/actions.constants";
import ModelPageDialog from "../projects/dialogs/model-page.dialog";
import { useState } from "react";

type Props = {
  title: string;
  sections: Array<SectionType>;
  type: "models" | "pages";
  isContent?: boolean;
};

export default function ModelsSidebar({ title, sections, type, isContent = false }: Props) {
  const { sectionDialogState, deleteSectionDialogState } = useEditorState((state) => state);
  const location = useLocation();
  const [dialogs, setDialogs] = useState({
    model: false,
  });

  return (
    <div className="h-full px-4 pt-4 border-r border-r-gray-94 w-96">
      <div className="flex flex-row items-center justify-between">
        <Heading>{title}</Heading>
        {!isContent && (
          <ModelPageDialog
            action={Actions.ADD_MODEL}
            open={dialogs.model}
            setOpen={(value) => setDialogs({ ...dialogs, model: value })}
            sections={sections}
          >
            <Button
              size="sm"
              variant="ghost"
              className="flex flex-row items-center justify-center gap-1.5"
              onClick={() => {
                setDialogs({ ...dialogs, model: true });
              }}
            >
              <PlusIcon />
              <span>Aggiungi modello</span>
            </Button>
          </ModelPageDialog>
        )}
      </div>
      <div className="h-3" />
      {type === "models" && <EditorChip type={type} />}
      <div className="h-6" />
      <div className="flex flex-col w-full">
        {sections && sections.length > 0
          ? sections
              .filter((section) => section.section_for === type.slice(0, -1))
              .map(({ id, logical_name, content }) => (
                <div key={id}>
                  <Accordion type="single" collapsible defaultValue="item-1">
                    <AccordionItem value={`item-${id}`} className="border-none">
                      <AccordionTrigger className="py-2.5 hover:no-underline">
                        <div className="flex flex-row items-center w-full">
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
                            {isContent ? (
                              <Muted>Nessun modello presente</Muted>
                            ) : (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="mt-2 gap-x-1"
                                onClick={() => deleteSectionDialogState.setOpenAndId(true, id)}
                              >
                                <TrashIcon />
                                <span>Rimuovi sezione</span>
                              </Button>
                            )}
                          </div>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              ))
          : isContent && (
              <div className="flex items-center justify-center w-full">
                <Muted>Nessuna sezione presente</Muted>
              </div>
            )}
        {!isContent && (
          <Button
            variant="secondary"
            size="sm"
            className="mt-2 gap-x-1"
            onClick={() => sectionDialogState.setOpenAndType(true, type)}
          >
            <PlusIcon />
            Aggiungi una sezione
          </Button>
        )}
      </div>

      <SectionDialog />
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
