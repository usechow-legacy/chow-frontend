import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import Action from "@/lib/actions";
import { Model } from "@/lib/entities/model.entity";
import { Section } from "@/lib/entities/section.entity";
import { cn } from "@/lib/utils";
import { Cross2Icon, PlusIcon } from "@radix-ui/react-icons";
import DeleteModelAlert from "./delete-model-alert";
import SelectFieldType from "./select-field-type";

export default function Editor({
  children,
  sections,
  model = undefined,
}: {
  children: React.ReactNode;
  action: Action;
  sections: Array<Section>;
  model?: Model | undefined;
}) {
  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="flex flex-col h-full">
        <SheetHeader className="flex flex-row w-full justify-between items-center border-b border-b-gray-200 px-4 py-2">
          <div className="flex flex-row">
            <DeleteModelAlert />

            <Button size="sm" variant="ghost" className="space-x-1 text-gray-500 h-6">
              <PlusIcon />
              <span>Add Content</span>
            </Button>
          </div>

          <SheetClose className="mt-0 m-0">
            <Cross2Icon />
          </SheetClose>
        </SheetHeader>
        <div className="flex flex-col space-y-4 flex-1">
          <div className="flex flex-col flex-1 space-y-4">
            <div className="flex flex-col px-4 space-y-4">
              <SheetTitle>Edit model</SheetTitle>

              <div className="w-full flex flex-col space-y-4 text-sm">
                <div className="grid grid-cols-[128px_1fr] w-full h-6">
                  <p className={cn("text-gray-500 font-medium text-sm")}>Name</p>
                  <Input
                    placeholder="Model Name"
                    className="text-gray-900 font-medium h-min border-none shadow-none p-0 m-0"
                  />
                </div>

                <div className="grid grid-cols-[128px_1fr] w-full h-6">
                  <p className={cn("text-gray-500 font-medium text-sm")}>Identifier</p>
                  <Input
                    placeholder="Model Identifier"
                    className="text-gray-900 font-medium h-min border-none shadow-none p-0 m-0"
                    pattern="^[a-z0-9]+(?:_[a-z0-9]+)*$"
                  />
                </div>

                <div className="grid grid-cols-[128px_1fr] w-full h-6 items-center">
                  <div className="grid grid-cols-[128px_1fr] w-full h-6 items-center">
                    <p className={cn("text-gray-500 font-medium text-sm")}>Section</p>

                    <Select>
                      <SelectTrigger className="border-none p-0 m-0 shadow-none h-6 w-full">
                        <SelectValue placeholder="Select a section" />
                      </SelectTrigger>
                      <SelectContent>
                        {sections.map((section) => (
                          <SelectItem key={section.id} value={section.id.toString()}>
                            {section.logicalName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  {/* <h2 className="text-primary-600 bg-primary-50 text-xs px-2 py-0.5 rounded font-medium w-min flex flex-row items-center justify-center">
                      BLOG
                    </h2> */}
                </div>

                <div>
                  <div className="grid grid-cols-[128px_1fr] w-full h-full">
                    <p className={cn("text-gray-500 font-medium text-sm")}>Description</p>
                    <Textarea placeholder="Model Description" className="text-gray-900 font-medium resize-none" />
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            <div className="flex flex-col px-4 space-y-4">
              <div className="flex flex-row w-full items-center justify-between">
                <h3 className="text-xs font-semibold">FIELDS</h3>

                <SelectFieldType />
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
