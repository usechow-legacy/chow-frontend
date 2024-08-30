import { getContent } from "@/actions/content.actions";
import { getMedia } from "@/actions/media.actions";
import { getModelByPhysicalName, getModels } from "@/actions/models.actions";
import { getSections } from "@/actions/sections.actions";
import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import ModelContextProvider from "@/contexts/model.context";
import { CardStackIcon, MixerHorizontalIcon, PlusIcon, StackIcon } from "@radix-ui/react-icons";
import ContentSheet from "./components/content-sheet";
import { DataTable } from "./components/data-table";
import ModelSheet from "./components/model-sheet";
import ColumnsHiding from "./components/columns-hiding";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export default async function Page({ params: { project, model } }: { params: { project: string; model: string } }) {
  const sectionsPromise = getSections(project);
  const currentModelPromise = getModelByPhysicalName(project, model);
  const contentPromise = getContent(project, model);
  const modelsPromise = getModels(project);
  const mediaPromise = getMedia(project);

  const [sections, currentModel, content, models, media] = await Promise.all([
    sectionsPromise,
    currentModelPromise,
    contentPromise,
    modelsPromise,
    mediaPromise,
  ]);

  if (!sections || !sections.success || !sections.data) {
    throw new Error("Failed to fetch sections data, add error handlers here");
  }

  if (!currentModel || !currentModel.success || !currentModel.data) {
    throw new Error("Failed to fetch model data, add error handlers here");
  }

  if (!content || !content.success || !content.data) {
    throw new Error("Failed to fetch content data, add error handlers here");
  }

  if (!models || !models.success || !models.data) {
    throw new Error("Failed to fetch models data, add error handlers here");
  }

  if (!media || !media.success || !media.data) {
    throw new Error("Failed to fetch media data, add error handlers here");
  }

  return (
    <div className="flex flex-col w-full h-full py-4">
      <ModelContextProvider value={{ project: project, model: currentModel.data, models: [], media: media.data || [] }}>
        <div className="flex flex-row items-center justify-between h-8 px-4 mb-4">
          <div className="flex flex-row items-baseline space-x-1.5">
            <h2 className="font-medium">{currentModel.data.logicalName}</h2>
            <p className="text-xs text-gray-600">#{currentModel.data.physicalName}</p>
          </div>

          <TooltipProvider delayDuration={100}>
            <div className="flex flex-row h-full">
              <div className="flex flex-row space-x-2 text-gray-700">
                <ColumnsHiding />

                <Tooltip>
                  <TooltipTrigger asChild>
                    <div>
                      <Button size="sm" variant="ghost" className="flex flex-row space-x-1.5 font-normal" disabled>
                        <MixerHorizontalIcon className="size-3.5" /> <span>Filters</span>
                      </Button>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" align="center">
                    Filters - Coming Soon
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <div>
                      <Button size="sm" variant="ghost" className="flex flex-row space-x-1.5 font-normal" disabled>
                        <CardStackIcon className="size-3.5" /> <span>Import/Export</span>
                      </Button>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" align="center">
                    Import/Export - Coming Soon
                  </TooltipContent>
                </Tooltip>
              </div>

              <div className="py-1.5 pl-3 pr-6">
                <Separator orientation="vertical" />
              </div>

              <div className="flex flex-row space-x-2">
                <ModelSheet project={project} model={model} />

                <ContentSheet model={currentModel.data}>
                  <Button size="sm" className="flex flex-row space-x-1.5">
                    <PlusIcon className="size-3.5" /> <span>New Item</span>
                  </Button>
                </ContentSheet>
              </div>
            </div>
          </TooltipProvider>
        </div>

        <ScrollArea className="flex flex-col flex-1 w-full overflow-hidden border-y border-y-gray-200">
          {!!currentModel.data.fields && currentModel.data.fields.length > 0 ? (
            <DataTable model={currentModel.data} data={content.data} />
          ) : (
            <div className="flex flex-col items-center justify-center w-full h-full mt-16 space-y-4">
              <div className="p-3 border border-gray-200 rounded-lg">
                <StackIcon className="text-gray-600 size-4" />
              </div>

              <div className="flex flex-col items-center justify-center">
                <h2 className="font-medium">No fields found</h2>
                <p className="text-sm text-center text-gray-700">Create a new one from the editor.</p>
              </div>
            </div>
          )}
        </ScrollArea>

        <Pagination>
          <PaginationContent className="flex justify-end w-full px-4 pt-4 text-gray-500">
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationEllipsis />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </ModelContextProvider>
    </div>
  );
}
