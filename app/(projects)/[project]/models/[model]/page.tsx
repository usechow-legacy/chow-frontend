import { getContent } from "@/actions/content.actions";
import { getModelByPhysicalName } from "@/actions/models.actions";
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
import Action from "@/lib/actions";
import { CardStackIcon, LayoutIcon, MixerHorizontalIcon, Pencil1Icon } from "@radix-ui/react-icons";
import Content from "./components/content";
import { DataTable } from "./components/data-table";
import Editor from "./components/editor";
import { getSections } from "@/actions/sections.actions";

export default async function Page({ params: { project, model } }: { params: { project: string; model: string } }) {
  const sections = await getSections(project);
  const body = await getModelByPhysicalName(project, model);
  const content = await getContent(project, model);

  if (!sections || !sections.success || !sections.data) {
    throw new Error("Failed to fetch sections data, add error handlers here");
  }

  if (!body || !body.success || !body.data) {
    throw new Error("Failed to fetch model data, add error handlers here");
  }

  if (!content || !content.success || !content.data) {
    throw new Error("Failed to fetch content data, add error handlers here");
  }

  return (
    <div className="w-full h-full py-4 flex flex-col">
      <div className="flex flex-row items-center justify-between h-8 px-4 mb-4">
        <h2 className="font-medium">{body.data.logicalName}</h2>

        <div className="flex flex-row h-full">
          <div className="flex flex-row space-x-2 text-gray-700">
            <Button size="sm" variant="ghost" className="flex flex-row space-x-1.5 font-normal">
              <LayoutIcon className="size-3.5" /> <span>Columns</span>
            </Button>

            <Button size="sm" variant="ghost" className="flex flex-row space-x-1.5 font-normal">
              <MixerHorizontalIcon className="size-3.5" /> <span>Filters</span>
            </Button>

            <Button size="sm" variant="ghost" className="flex flex-row space-x-1.5 font-normal">
              <CardStackIcon className="size-3.5" /> <span>Import/Export</span>
            </Button>
          </div>

          <div className="py-1.5 pl-3 pr-6">
            <Separator orientation="vertical" />
          </div>

          <div className="flex flex-row space-x-2">
            <Editor action={Action.UPDATE_MODEL} sections={sections.data} model={body.data}>
              <Button size="sm" variant="outline" className="flex flex-row space-x-1.5">
                <Pencil1Icon className="size-3.5" /> <span>Edit Model</span>
              </Button>
            </Editor>
            <Content />
          </div>
        </div>
      </div>

      <ScrollArea className="w-full flex flex-col flex-1 overflow-hidden border-y border-y-gray-200">
        {!!body.data.fields && body.data.fields.length > 0 ? (
          <DataTable fields={body.data.fields} data={content.data} />
        ) : (
          "No models found"
        )}
      </ScrollArea>

      <Pagination>
        <PaginationContent className="px-4 pt-4 w-full flex justify-end text-gray-500">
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
    </div>
  );
}
