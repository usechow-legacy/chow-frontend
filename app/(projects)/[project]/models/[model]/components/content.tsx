import { getModels } from "@/actions/models.actions";
import ModelName from "@/app/(projects)/[project]/models/[model]/components/model-name";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { Model } from "@/lib/entities/model.entity";
import { Cross2Icon, Pencil1Icon, PlusIcon, TrashIcon } from "@radix-ui/react-icons";
import ContentForm from "./content-form";
import FieldCard from "./field-card";
import ModelDescription from "./model-description";
import SelectFieldType from "./select-field-type";
import { getMedia } from "@/actions/media.actions";

export default async function Content({ model, project }: { model: Model; project: string }) {
  const models = await getModels(project);
  const media = await getMedia(project);

  if (!models || !models.success || !models.data) {
    throw new Error("Failed to fetch models data, add error handlers here");
  }

  if (!media || !media.success || !media.data) {
    throw new Error("Failed to fetch media data, add error handlers here");
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button size="sm" className="flex flex-row space-x-1.5">
          <PlusIcon className="size-3.5" /> <span>New Item</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col h-full">
        <SheetHeader className="flex flex-row items-center justify-between w-full px-4 py-2 border-b border-b-gray-200">
          <div className="flex flex-row">
            <Button size="sm" variant="destructive" className="h-6 space-x-1 bg-white hover:bg-error-50 text-error-600">
              <TrashIcon />
              <span>Delete Item</span>
            </Button>

            <Button size="sm" variant="ghost" className="h-6 space-x-1 text-gray-500">
              <Pencil1Icon />
              <span>Edit Model</span>
            </Button>
          </div>

          <SheetClose className="m-0 mt-0">
            <Cross2Icon />
          </SheetClose>
        </SheetHeader>

        <div className="flex flex-col px-4 space-y-4">
          <div className="flex flex-col space-y-1">
            <SheetTitle>
              <ModelName name={model.logicalName} identifier={model.physicalName} />
            </SheetTitle>
            <SheetDescription className="w-full">
              <ModelDescription description={model.description} identifier={model.physicalName} />
            </SheetDescription>
          </div>

          <div className="flex flex-col w-full space-y-4 text-sm">
            <div className="grid grid-cols-[128px_1fr] w-full h-6">
              <p className="font-medium text-gray-500">ID</p>
              <h2 className="font-medium text-gray-700">1234</h2>
            </div>

            <div className="grid grid-cols-[128px_1fr] w-full h-6">
              <p className="font-medium text-gray-500">Published</p>
              <h2 className="font-medium text-gray-700">
                <Switch />
              </h2>
            </div>

            <div className="grid grid-cols-[128px_1fr] w-full h-6">
              <p className="font-medium text-gray-500">Updated At</p>
              <h2 className="font-medium text-gray-700">02:45, Wed 31, July</h2>
            </div>

            <div className="grid grid-cols-[128px_1fr] w-full h-6">
              <p className="font-medium text-gray-500">Created At</p>
              <h2 className="font-medium text-gray-700">16:39, Mon 29, July</h2>
            </div>
          </div>
        </div>

        <Separator />

        <div className="flex flex-row items-center justify-between w-full px-4">
          <h3 className="text-xs font-semibold">FIELDS</h3>

          <SelectFieldType>
            <FieldCard models={models.data} />
          </SelectFieldType>
        </div>

        <ContentForm project={project} model={model} media={media.data} />
      </SheetContent>
    </Sheet>
  );
}
