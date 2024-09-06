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

export default async function Layout({
  children,
  params,
  searchParams = { page: "1" },
}: {
  children: React.ReactNode;
  params: { project: string; model: string };
  searchParams?: { page?: string };
}) {
  const page = searchParams.page ? parseInt(searchParams.page) : 1;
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
    <ModelContextProvider value={{ project: params.project, model: model.data, models: [], media: media.data || [] }}>
      <div className="flex flex-col w-full h-full py-4">
        <div className="flex flex-row items-center justify-between h-8 px-4 mb-4">
          <div className="flex flex-row items-baseline space-x-1.5">
            <h2 className="font-medium">{model.data.logicalName}</h2>
            <p className="text-xs text-gray-600">#{model.data.physicalName}</p>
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
                <ModelSheet project={params.project} model={params.model} />

                <ContentSheet model={model.data}>
                  <Button size="sm" className="flex flex-row space-x-1.5">
                    <PlusIcon className="size-3.5" /> <span>New Item</span>
                  </Button>
                </ContentSheet>
              </div>
            </div>
          </TooltipProvider>
        </div>

        <div className="flex-1 overflow-x-scroll border-y border-y-gray-200">{children}</div>

        <Pagination total={content.data.pagination.total} />
      </div>
    </ModelContextProvider>
  );
}
