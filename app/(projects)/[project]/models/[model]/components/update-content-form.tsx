"use client";

import { updateContent } from "@/actions/content.actions";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SheetFooter } from "@/components/ui/sheet";
import { useModelContext } from "@/contexts/model.context";
import { FieldType } from "@/lib/enums/field-type.enum";
import { getContentValidator } from "@/lib/utils";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";
import { CheckIcon } from "@radix-ui/react-icons";
import { toast } from "sonner";
import FieldInput from "./field-input";
import Spinner from "@/components/ui/spinner";

export default function UpdateContentForm() {
  const context = useModelContext();

  const {
    form,
    handleSubmitWithAction,
    resetFormAndAction,
    action: { isExecuting },
  } = useHookFormAction(
    updateContent.bind(null, context.project!, context.model!.physicalName, 0),
    valibotResolver(getContentValidator(context.model!.fields || [])),
    {
      formProps: {
        mode: "onSubmit",
        defaultValues: context.model!.fields?.reduce((acc, field) => {
          if (
            field.type === FieldType.TEXT ||
            field.type === FieldType.EMAIL ||
            field.type === FieldType.HIDDEN_TEXT ||
            field.type === FieldType.DATE ||
            field.type === FieldType.RICH_TEXT ||
            field.type === FieldType.MEDIA ||
            field.type === FieldType.RELATION
          ) {
            acc[field.physicalName as string] = "";
          } else if (field.type === FieldType.NUMBER || field.type === FieldType.DECIMAL_NUMBER) {
            acc[field.physicalName as string] = 0;
          }
          return acc;
        }, {} as Record<string, string | number>),
      },
      actionProps: {
        onSuccess: () => {
          resetFormAndAction();
          toast.success("Item updated!", {
            description: `An item has been update in ${context.model!.logicalName.toLowerCase()}`,
          });
        },
        onError: (data) => {
          toast.error("Failed to update.", {
            description: "An error occurred, please try again later.",
          });
        },
      },
    }
  );

  return (
    <Form {...form}>
      <form onSubmit={handleSubmitWithAction} className="flex flex-col h-full overflow-hidden">
        <ScrollArea className="flex flex-col flex-1 w-full px-4 overflow-hidden">
          <div className="pb-4 gap-4 grid grid-cols-2">
            {context.model!.fields?.map((field) => (
              <FieldInput key={field.physicalName} form={form} current={field} media={context.media} />
            ))}
          </div>
        </ScrollArea>

        <SheetFooter className="px-4 py-4 border-t border-t-gray-200 h-min">
          <Button size="sm" variant="ghost">
            Cancel
          </Button>

          <Button type="submit" size="sm" className="space-x-1" disabled={isExecuting}>
            {isExecuting ? <Spinner /> : <CheckIcon />}
            <span>Save</span>
          </Button>
        </SheetFooter>
      </form>
    </Form>
  );
}
