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
import { Model } from "@/lib/entities/model.entity";
import { Cross2Icon } from "@radix-ui/react-icons";
import React from "react";
import CreateContentForm from "./create-content-form";
import UpdateContentForm from "./update-content-form";
import DeleteItemAlert from "./delete-item-alert";
import dayjs from "dayjs";

export default function ContentSheet({
  children,
  model,
  content,
}: {
  children: React.ReactNode;
  model: Model;
  content?: Record<string, unknown>;
}) {
  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="flex flex-col h-full">
        <SheetHeader className="flex flex-row items-center justify-between w-full px-4 py-2 border-b border-b-gray-200">
          <DeleteItemAlert disabled={!content} item={content!} />

          <SheetClose className="m-0 mt-0">
            <Cross2Icon />
          </SheetClose>
        </SheetHeader>

        <div className="flex flex-col px-4 space-y-6">
          <div className="flex flex-col space-y-1">
            <SheetTitle className="flex flex-row items-baseline space-x-2">
              <span>{!!content ? `Update item in ${model.logicalName}` : `Add new item in ${model.logicalName}`}</span>
            </SheetTitle>
            <SheetDescription className="w-full">{model.description}</SheetDescription>
          </div>

          <div className="flex flex-col w-full space-y-4 text-sm">
            {!!content && (
              <div className="grid grid-cols-[128px_1fr] w-full h-6">
                <p className="text-gray-500">ID</p>
                <h2 className="font-medium text-gray-700">{content.id as number}</h2>
              </div>
            )}

            {/* <div className="grid grid-cols-[128px_1fr] w-full h-6">
              <p className="text-gray-500">Published</p>
              <h2 className="font-medium text-gray-700">
                <Switch />
              </h2>
            </div> */}

            <div className="grid grid-cols-[128px_1fr] w-full h-6">
              <p className="text-gray-500">Updated At</p>
              <h2 className="text-gray-700">
                {dayjs(!!content ? new Date(content.updated_at as string) : Date.now()).format("HH:mm, ddd DD, MMMM")}
              </h2>
            </div>

            <div className="grid grid-cols-[128px_1fr] w-full h-6">
              <p className="text-gray-500">Created At</p>
              <h2 className="text-gray-700">
                {dayjs(!!content ? new Date(content.created_at as string) : Date.now()).format("HH:mm, ddd DD, MMMM")}
              </h2>
            </div>
          </div>
        </div>

        <Separator />

        <div className="flex flex-row items-center justify-between w-full px-4">
          <h3 className="text-xs font-semibold">FIELDS</h3>
        </div>

        {!!content ? <UpdateContentForm row={content} /> : <CreateContentForm />}
      </SheetContent>
    </Sheet>
  );
}
