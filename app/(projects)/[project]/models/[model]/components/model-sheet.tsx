import { getModelByPhysicalName, getModels } from "@/actions/models.actions";
import { getSections } from "@/actions/sections.actions";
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
import { fieldData } from "@/lib/enums/field-type.enum";
import { Cross2Icon, Pencil1Icon, StackIcon } from "@radix-ui/react-icons";
import dayjs from "dayjs";
import DeleteModelAlert from "./delete-model-alert";
import FieldCard from "./field-card";
import ModelDescription from "./model-description";
import ModelName from "./model-name";
import SectionSelect from "./section-select";
import SelectFieldType from "./select-field-type";
import AddField from "./add-field";
import EditorContextProvider from "@/contexts/editor.context";

export default async function ModelSheet({ project, model }: { project: string; model: string }) {
  const sections = await getSections(project);
  const models = await getModels(project);
  const current = await getModelByPhysicalName(project, model);

  if (!models || !models.success || !models.data) {
    throw new Error("Failed to fetch models data, add error handlers here");
  }

  if (!current || !current.success || !current.data) {
    throw new Error("Failed to fetch model data, add error handlers here");
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button size="sm" variant="outline" className="flex flex-row space-x-1.5">
          <Pencil1Icon className="size-3.5" /> <span>Update Model</span>
        </Button>
      </SheetTrigger>

      <EditorContextProvider>
        <SheetContent className="flex flex-col h-full">
          <SheetHeader className="flex flex-row items-center justify-between w-full px-4 py-2 border-b border-b-gray-200">
            <DeleteModelAlert />

            <SheetClose className="m-0 mt-0">
              <Cross2Icon />
            </SheetClose>
          </SheetHeader>

          <div className="flex flex-col px-4 space-y-4">
            <div className="flex flex-col space-y-1">
              <SheetTitle>Edit Model</SheetTitle>
              <SheetDescription className="w-full">Update your model&apos;s information and fields.</SheetDescription>
            </div>

            <div className="flex flex-col w-full space-y-4 text-sm">
              <div className="grid grid-cols-[128px_1fr] w-full h-6">
                <p className="font-medium text-gray-500">Name</p>
                <ModelName identifier={current.data.physicalName} name={current.data.logicalName} />
              </div>

              <div className="grid grid-cols-[128px_1fr] w-full h-6">
                <p className="font-medium text-gray-500">Identifier</p>
                <h2 className="font-medium text-gray-500">#{current.data.physicalName}</h2>
              </div>

              <div className="grid grid-cols-[128px_1fr] w-full h-6">
                <p className="font-medium text-gray-500">Section</p>
                <SectionSelect sections={sections.data || []} defaultValue={current.data.sectionId} update />
              </div>

              <div className="grid grid-cols-[128px_1fr] w-full">
                <p className="font-medium text-gray-500">Description</p>
                <ModelDescription identifier={current.data.physicalName} description={current.data.description} />
              </div>

              <div className="grid grid-cols-[128px_1fr] w-full h-6">
                <p className="font-medium text-gray-500">Updated At</p>
                <h2 className="font-medium text-gray-500">
                  {dayjs(new Date(current.data.updatedAt)).format("HH:mm, ddd DD, MMMM")}
                </h2>
              </div>

              <div className="grid grid-cols-[128px_1fr] w-full h-6">
                <p className="font-medium text-gray-500">Created At</p>
                <h2 className="font-medium text-gray-500">
                  {dayjs(new Date(current.data.createdAt)).format("HH:mm, ddd DD, MMMM")}
                </h2>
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

          <div className="flex flex-col h-full px-4 space-y-6">
            {current.data.fields && current.data.fields.length > 0 ? (
              current.data.fields.map((field) => (
                <AddField key={field.physicalName} models={models.data || []} type={field.type} field={field}>
                  <div className="flex flex-row items-center justify-between w-full p-1 transition-colors rounded-md cursor-pointer hover:bg-gray-50">
                    <div className="flex flex-row items-center space-x-4">
                      <div className="flex items-center justify-center rounded-md size-10 bg-gray-50">
                        {fieldData[field.type].getIcon("size-4")}
                      </div>

                      <div>
                        <div className="flex flex-row items-baseline space-x-1">
                          <h2 className="text-sm font-medium">{field.logicalName}</h2>
                          <p className="text-sm text-gray-500">#{field.physicalName}</p>
                        </div>
                        <p className="text-sm text-gray-700">{field.description}</p>
                      </div>
                    </div>

                    <span className="px-2 py-0.5 text-xs bg-gray-50 rounded-sm">{fieldData[field.type].label}</span>
                  </div>
                </AddField>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center w-full h-full space-y-4">
                <div className="p-3 border border-gray-200 rounded-lg">
                  <StackIcon className="text-gray-600 size-4" />
                </div>

                <div className="flex flex-col items-center justify-center">
                  <h2 className="font-medium">No fields found</h2>
                  <p className="text-sm text-center text-gray-700">
                    Create a new one clicking <br /> on the new field button.
                  </p>
                </div>
              </div>
            )}
          </div>
        </SheetContent>
      </EditorContextProvider>
    </Sheet>
  );
}
