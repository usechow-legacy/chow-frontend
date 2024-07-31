import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckIcon,
  Cross2Icon,
  HeightIcon,
  ImageIcon,
  Pencil1Icon,
  PlusIcon,
  TextAlignLeftIcon,
  TextIcon,
  TrashIcon,
} from "@radix-ui/react-icons";

export default function Editor() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button size="sm" variant="outline" className="flex flex-row space-x-1.5">
          <Pencil1Icon className="size-3.5" /> <span>Edit Model</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col h-full">
        <SheetHeader className="flex flex-row w-full justify-between items-center border-b border-b-gray-200 px-4 py-2">
          <div className="flex flex-row">
            <Button size="sm" variant="destructive" className="space-x-1 h-6">
              <TrashIcon />
              <span>Delete</span>
            </Button>

            <Button size="sm" variant="ghost" className="space-x-1 text-gray-500 h-6">
              <PlusIcon />
              <span>Add Content</span>
            </Button>
          </div>

          <SheetClose className="mt-0 m-0">
            <Cross2Icon />
          </SheetClose>
        </SheetHeader>

        <div className="flex flex-col flex-1 space-y-4">
          <div className="flex flex-col px-4 space-y-4">
            <SheetTitle>Edit Model</SheetTitle>

            <div className="w-full flex flex-col space-y-4 text-sm">
              <div className="grid grid-cols-[128px_1fr] w-full h-6">
                <p className="text-gray-500 font-medium">Name</p>
                <h2 className="text-gray-900 font-medium">Articles</h2>
              </div>

              <div className="grid grid-cols-[128px_1fr] w-full h-6">
                <p className="text-gray-500 font-medium">Identifier</p>
                <h2 className="text-gray-700 font-medium">articles</h2>
              </div>

              <div className="grid grid-cols-[128px_1fr] w-full h-6">
                <p className="text-gray-500 font-medium">Section</p>
                <h2 className="text-primary-600 bg-primary-50 text-xs px-2 py-0.5 rounded font-medium w-min flex flex-row items-center justify-center">
                  BLOG
                </h2>
              </div>

              <div className="grid grid-cols-[128px_1fr] w-full">
                <p className="text-gray-500 font-medium">Description</p>
                <Textarea placeholder="Model description" className="resize-none" />
              </div>
            </div>
          </div>

          <Separator />

          <div className="flex flex-col px-4 space-y-4">
            <h3 className="text-xs font-semibold">FIELDS</h3>

            <div className="flex flex-col space-y-6">
              <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-4">
                <div className="size-8 bg-gray-50 flex justify-center items-center rounded-md">
                  <TextIcon />
                </div>

                <div className="flex flex-row space-x-2 items-baseline">
                  <h2 className="text-gray-700 font-medium text-sm">Title</h2>
                  <p className="text-gray-500 font-medium text-xs">#title</p>
                </div>

                <div className="text-gray-900 bg-gray-50 text-xs px-2 py-0.5 rounded font-medium w-min flex flex-row items-center justify-center">
                  text
                </div>
              </div>

              <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-4">
                <div className="size-8 bg-gray-50 flex justify-center items-center rounded-md">
                  <TextIcon />
                </div>

                <div className="flex flex-row space-x-2 items-baseline">
                  <h2 className="text-gray-700 font-medium text-sm">Description</h2>
                  <p className="text-gray-500 font-medium text-xs">#description</p>
                </div>

                <div className="text-gray-900 bg-gray-50 text-xs px-2 py-0.5 rounded font-medium w-min flex flex-row items-center justify-center">
                  text
                </div>
              </div>

              <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-4">
                <div className="size-8 bg-gray-50 flex justify-center items-center rounded-md">
                  <HeightIcon className="rotate-90" />
                </div>

                <div className="flex flex-row space-x-2 items-baseline">
                  <h2 className="text-gray-700 font-medium text-sm">Authors</h2>
                  <p className="text-gray-500 font-medium text-xs">#authors</p>
                </div>

                <div className="text-gray-900 bg-gray-50 text-xs px-2 py-0.5 rounded font-medium w-min flex flex-row items-center justify-center">
                  relation
                </div>
              </div>

              <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-4">
                <div className="size-8 bg-gray-50 flex justify-center items-center rounded-md">
                  <TextAlignLeftIcon />
                </div>

                <div className="flex flex-row space-x-2 items-baseline">
                  <h2 className="text-gray-700 font-medium text-sm">Content</h2>
                  <p className="text-gray-500 font-medium text-xs">#content</p>
                </div>

                <div className="text-gray-900 bg-gray-50 text-xs px-2 py-0.5 rounded font-medium w-min flex flex-row items-center justify-center text-nowrap">
                  rich text
                </div>
              </div>

              <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-4">
                <div className="size-8 bg-gray-50 flex justify-center items-center rounded-md">
                  <ImageIcon />
                </div>

                <div className="flex flex-row space-x-2 items-baseline">
                  <h2 className="text-gray-700 font-medium text-sm">Image</h2>
                  <p className="text-gray-500 font-medium text-xs">#image</p>
                </div>

                <div className="text-gray-900 bg-gray-50 text-xs px-2 py-0.5 rounded font-medium w-min flex flex-row items-center justify-center">
                  media
                </div>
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
