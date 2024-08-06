"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Field } from "@/lib/entities/field.entity";
import { Media } from "@/lib/entities/media.entity";
import { CheckIcon, ImageIcon } from "@radix-ui/react-icons";
import MediaCard from "../media/components/media-card";
import { useState } from "react";
import { cn } from "@/lib/utils";
import FieldSettings from "../models/[model]/components/field-settings";

export default function SelectMedia({
  current,
  media,
  onChange,
}: {
  current: Field;
  media: Array<Media>;
  onChange: (selected: Array<number>) => void;
}) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Array<number>>([]);

  const handleSelection = (value: number) => {
    const found = selected.indexOf(value);

    if (current.multipleValues) {
      if (found === -1) {
        setSelected((prevState) => [...prevState, value]);
      } else {
        setSelected((prevState) => prevState.filter((stateValue) => stateValue !== value));
      }
    } else {
      setSelected((prevState) => (prevState[0] === value ? [] : [value]));
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="w-full flex flex-col items-start space-y-2">
        <FieldSettings field={current}>
          <Label>{current.logicalName}</Label>
        </FieldSettings>
        <div className="w-full border border-gray-200 rounded-md text-sm py-2 flex flex-row items-start px-4 text-gray-500">
          <span>{selected.length === 0 ? "Select media" : `${selected.length} media selected`}</span>
        </div>
      </DialogTrigger>
      <DialogContent className="max-w-xl">
        <DialogHeader className="flex flex-row items-center p-4 space-x-4 border-b border-b-gray-200">
          <div className="flex items-center justify-center border border-gray-300 rounded-md shadow-sm size-9">
            <ImageIcon className="size-5" />
          </div>

          <div>
            <DialogTitle>Select Media</DialogTitle>
            <DialogDescription className="text-xs">Select one file or multiple files</DialogDescription>
          </div>
        </DialogHeader>

        <ScrollArea className="h-96 px-4 py-4 overflow-hidden">
          <div className="grid grid-cols-2 gap-4">
            {media.map((item) => (
              <div key={item.id} onClick={() => handleSelection(item.id)}>
                <MediaCard
                  media={item}
                  className={
                    (cn("hover:border-gray-900"),
                    !!selected.find((currentSelected) => currentSelected === item.id)
                      ? "bg-primary-50 border-primary-500"
                      : "")
                  }
                />
              </div>
            ))}
          </div>
        </ScrollArea>

        <DialogFooter className="p-4 border-t border-t-gray-200">
          <DialogClose asChild>
            <Button size="sm" variant="ghost">
              Cancel
            </Button>
          </DialogClose>

          <Button
            size="sm"
            className="space-x-1"
            onClick={() => {
              setOpen(false);
              onChange(selected);
            }}
          >
            <CheckIcon />
            <span>Save</span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
