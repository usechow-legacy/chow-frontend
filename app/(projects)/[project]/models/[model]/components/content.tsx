import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { CheckIcon, Cross2Icon, Pencil1Icon, PlusIcon, TrashIcon } from "@radix-ui/react-icons";
import SelectFieldType from "./select-field-type";

export default function Content() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button size="sm" className="flex flex-row space-x-1.5">
          <PlusIcon className="size-3.5" /> <span>New Item</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col h-full">
        <SheetHeader className="flex flex-row w-full justify-between items-center border-b border-b-gray-200 px-4 py-2">
          <div className="flex flex-row">
            <Button size="sm" variant="destructive" className="space-x-1 h-6 bg-white hover:bg-error-50 text-error-600">
              <TrashIcon />
              <span>Delete Item</span>
            </Button>

            <Button size="sm" variant="ghost" className="space-x-1 text-gray-500 h-6">
              <Pencil1Icon />
              <span>Edit Model</span>
            </Button>
          </div>

          <SheetClose className="mt-0 m-0">
            <Cross2Icon />
          </SheetClose>
        </SheetHeader>

        <div className="flex flex-col flex-1 space-y-4">
          <div className="flex flex-col px-4 space-y-4">
            <div className="flex flex-col space-y-1">
              <SheetTitle>Edit Content</SheetTitle>
              <SheetDescription className="text-sm text-gray-700">
                Articles model description, Lorem ipsum dolor sit amet, consectetur adipiscing elit, consectetur
                adipiscing elit.
              </SheetDescription>
            </div>

            <div className="w-full flex flex-col space-y-4 text-sm">
              <div className="grid grid-cols-[128px_1fr] w-full h-6">
                <p className="text-gray-500 font-medium">ID</p>
                <h2 className="text-gray-700 font-medium">1234</h2>
              </div>

              <div className="grid grid-cols-[128px_1fr] w-full h-6">
                <p className="text-gray-500 font-medium">Identifier</p>
                <h2 className="text-gray-700 font-medium">
                  <Switch />
                </h2>
              </div>

              <div className="grid grid-cols-[128px_1fr] w-full h-6">
                <p className="text-gray-500 font-medium">Updated At</p>
                <h2 className="text-gray-700 font-medium">02:45, Wed 31, July</h2>
              </div>

              <div className="grid grid-cols-[128px_1fr] w-full h-6">
                <p className="text-gray-500 font-medium">Created At</p>
                <h2 className="text-gray-700 font-medium">16:39, Mon 29, July</h2>
              </div>
            </div>
          </div>

          <Separator />

          <div className="px-4 flex flex-col space-y-4">
            <div className="flex flex-row w-full items-center justify-between">
              <h3 className="text-xs font-semibold">FIELDS</h3>

              <SelectFieldType />
            </div>

            <div className="flex flex-col space-y-6">
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="title">Title</Label>
                <Input type="text" id="title" placeholder="Title" />
              </div>

              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Article description" className="resize-none" />
              </div>

              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="authors">Authors</Label>
                <Input id="authors" placeholder="Select authors" />
              </div>

              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="content">Content</Label>
                <Textarea id="content" placeholder="Article content" className="resize-none h-32" />
              </div>

              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="image">Image</Label>
                <Textarea id="image" placeholder="Image" className="resize-none" />
              </div>
            </div>
          </div>
        </div>

        <SheetFooter className="px-4 py-4 border-t border-t-gray-200">
          <Button size="sm" variant="ghost">
            Cancel
          </Button>

          <Button type="submit" size="sm" className="space-x-1">
            <CheckIcon />
            <span>Save</span>
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
