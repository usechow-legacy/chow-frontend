import { useLocation } from "@remix-run/react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "~/components/ui/accordion";
import type { SectionType } from "~/interfaces/models/section.type";
import EditorChip from "./editor/chip/chip";
import useEditorState from "~/store/editor.store";
import SectionModel from "./editor/section/model";
import { Heading, Muted } from "../typography";
import { Button } from "../ui/button";
import { PlusIcon, TrashIcon } from "@radix-ui/react-icons";
import SectionDialog from "./editor/dialogs/section.dialog";
import Actions from "~/constants/actions.constants";

type Props = {
  title: string;
  sections: Array<SectionType>;
  type: "models" | "pages";
  isContent?: boolean;
};

export default function ModelsSidebar({ title, sections, type, isContent = false }: Props) {
  const location = useLocation();
  const { sectionDialogState, modelDialogState, deleteSectionDialogState } = useEditorState((state) => state);

  return (
    <div className="h-full px-4 pt-4 border-r border-r-muted w-96">
      <div className="flex flex-row items-center justify-between">
        <div className="py-1">
          <Heading>{title}</Heading>
        </div>
        {!isContent && (
          <Button
            size="sm"
            variant="ghost"
            className="flex flex-row items-center justify-center gap-1.5"
            onClick={() => {
              modelDialogState.setIsOpenAndAction(true, Actions.ADD_MODEL);
            }}
          >
            <PlusIcon />
            <span>Add model</span>
          </Button>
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
                              <Muted>No models found</Muted>
                            ) : (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="mt-2 gap-x-1"
                                onClick={() => deleteSectionDialogState.setOpenAndId(true, id)}
                              >
                                <TrashIcon />
                                <span>Remove section</span>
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
                <Muted>No sections found</Muted>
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
            Add section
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
