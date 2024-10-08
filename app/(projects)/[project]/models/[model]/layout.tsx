import { getMedia } from "@/actions/media.actions";
import { getModelByPhysicalName } from "@/actions/models.actions";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import ModelContextProvider from "@/contexts/model.context";
import { CardStackIcon, MixerHorizontalIcon, PlusIcon } from "@radix-ui/react-icons";
import ColumnsHiding from "./components/columns-hiding";
import ContentSheet from "./components/content-sheet";
import ModelSheet from "./components/model-sheet";
import Pagination from "./components/pagination";
import { getContent } from "@/actions/content.actions";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export default async function Layout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: { project: string; model: string };
}>) {
  const model = await getModelByPhysicalName(params.project, params.model);
  const media = await getMedia(params.project);

  if (!model || !model.success || !model.data) {
    throw new Error("Failed to fetch model data, add error handlers here");
  }

  if (!media || !media.success || !media.data) {
    throw new Error("Failed to fetch model data, add error handlers here");
  }

  const content = await getContent(params.project, params.model, 0, 1);

  if (!content || !content.success || !content.data) {
    throw new Error("Failed to fetch content data, add error handlers here");
  }

  return (
    <div className="grid grid-cols-1 grid-rows-[auto_1fr_auto] max-h-full h-full">
      <div className="flex flex-row items-center justify-between px-4">
        <div className="flex flex-row items-baseline space-x-1.5">
          <h2 className="font-medium">{model.data.logicalName}</h2>
          <p className="text-xs text-dark-gray">#{model.data.physicalName}</p>
        </div>

        <TooltipProvider delayDuration={100}>
          <div className="flex flex-row h-full items-center">
            <div className="flex flex-row space-x-2 text-dark-gray">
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
            </div>

            <div className="py-1.5 pl-3 pr-6">
              <Separator orientation="vertical" />
            </div>

            <div className="flex flex-row space-x-2 py-4">
              <ModelSheet project={params.project} model={params.model} />

              <ContentSheet model={model.data}>
                <Button className="flex flex-row space-x-1.5">
                  <PlusIcon className="size-3.5" /> <span>New Item</span>
                </Button>
              </ContentSheet>
            </div>
          </div>
        </TooltipProvider>
      </div>

      <div className="overflow-y-auto no-scrollbar border-y border-y-tertiary">
        <ModelContextProvider
          value={{ project: params.project, model: model.data, models: [], media: media.data || [] }}
        >
          {children}
        </ModelContextProvider>
      </div>

      <Pagination total={content.data.pagination.total} />
    </div>
  );
}
