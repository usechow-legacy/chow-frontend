import { useFetcher } from "@remix-run/react";
import type { ModelType } from "~/interfaces/models/model.type";
import Button from "../core/button";
import FieldSwitch from "./fieldSwitch";
import useContentStore from "~/store/content.store";
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle } from "../ui/sheet";
import { useForm } from "react-hook-form";
import { Form } from "../ui/form";
import { FieldTypes } from "~/data/fields.data";
import Actions from "~/constants/actions.constants";
import { useEffect, useState } from "react";
import { ServiceResponse } from "~/interfaces/core.type";
import Spinner from "../ui/spinner";
import dayjs from "dayjs";

type Props = {
  model: ModelType;
  children?: React.ReactNode;
};

export default function AddContentSheet({ model, children }: Props) {
  const { contentSheetState } = useContentStore((state) => state);
  const fetcher = useFetcher();
  const [loading, setLoading] = useState(false);

  const form = useForm({
    defaultValues: model.fields?.reduce(
      (acc, field) => {
        if (
          field.type === FieldTypes.TEXT ||
          field.type === FieldTypes.EMAIL ||
          field.type === FieldTypes.HIDDEN_TEXT ||
          field.type === FieldTypes.DATE ||
          field.type === FieldTypes.FORMATTED_TEXT
        ) {
          acc[field.physical_name as string] = "";
        } else if (field.type === FieldTypes.NUMBER || field.type === FieldTypes.DECIMAL_NUMBER) {
          acc[field.physical_name as string] = 0;
        }
        return acc;
      },
      {} as Record<string, string | number>,
    ),
  });

  function onSubmit(values: Record<string, unknown>) {
    console.log(values);

    const body = new FormData();
    body.append("action", Actions.ADD_CONTENT);
    Object.entries(values).forEach(([key, value]) => {
      const field = model.fields?.find((field) => field.physical_name === key);
      if (!field) return;

      switch (field.type) {
        case FieldTypes.TEXT:
        case FieldTypes.EMAIL:
        case FieldTypes.HIDDEN_TEXT: {
          body.append(key, value as string);
          break;
        }
        case FieldTypes.DATE: {
          body.append(key, dayjs(value as string).format("YYYY-MM-DD"));
          break;
        }
        case FieldTypes.NUMBER:
        case FieldTypes.DECIMAL_NUMBER: {
          body.append(key, String(value));
          break;
        }
      }
    });

    fetcher.submit(body, {
      method: "POST",
      encType: "multipart/form-data",
    });
  }

  useEffect(() => {
    if (fetcher && fetcher.data && fetcher.state === "idle") {
      const response = fetcher.data as ServiceResponse<{ [key: string]: string }>;

      if (response.success) {
        contentSheetState.setIsOpenAndAction(false, undefined);
        form.reset();
      } else {
        Object.keys(response.data).forEach((key) => {
          form.setError(key as string, {
            message: response.data[key],
          });
        });
      }
    }

    setLoading(fetcher.state === "submitting" || fetcher.state === "loading");
  }, [fetcher]);

  return (
    <Sheet
      open={contentSheetState.isOpen}
      onOpenChange={() => {
        contentSheetState.setIsOpenAndAction(false, undefined);
        form.reset();
      }}
    >
      <SheetContent className="w-1/3">
        <SheetHeader>
          <SheetTitle>Aggiungi un elemento</SheetTitle>
        </SheetHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col flex-1 w-full h-full py-4">
            <div className="flex flex-col flex-1 w-full mb-4 overflow-y-scroll">
              <div className="grid grid-cols-2 gap-y-4 gap-x-2">
                {model?.fields?.map((field) => <FieldSwitch key={field.id} form={form} currentField={field} />)}
              </div>
            </div>

            <SheetFooter>
              <Button
                variant="secondary"
                onClick={() => {
                  contentSheetState.setIsOpenAndAction(false, undefined);
                  form.reset();
                }}
              >
                Annulla
              </Button>

              <Button type="submit">{loading ? <Spinner /> : "Salva"}</Button>
            </SheetFooter>
          </form>
        </Form>

        {/* <fetcher.Form method="POST" className="flex flex-col justify-between flex-1 h-full mt-4">
          <input type="hidden" name="action" value={contentSheetState.action} />

          {contentSheetState.row && <input type="hidden" name="id" value={contentSheetState.row.id as string} />}

          <div className="space-y-4">
            {model?.fields?.map((field) => (
              <FieldSwitch
                key={field.id}
                field={field}
                values={values}
                setValues={setValues}
                relation={field.relation}
                error={errors?.[field.physical_name]}
              />
            ))}
          </div>

          <div className="flex flex-row space-x-4">
            <Button className="w-full" variant="secondary">
              Annulla
            </Button>
            <Button
              className="w-full"
              type="submit"
              loading={contentSheetState.action && formState[contentSheetState.action]?.isLoading}
            >
              Salva
            </Button>
          </div>
        </fetcher.Form> */}

        {children}
      </SheetContent>
    </Sheet>

    // <SideSheet sheetState={contentSheetState} title="Aggiungi un elemento" onClose={handleClose}>
    //   <fetcher.Form method="POST" className="flex flex-col justify-between flex-1 h-full">
    //     <input type="hidden" name="action" value={contentSheetState.action} />

    //     {contentSheetState.row && <input type="hidden" name="id" value={contentSheetState.row.id as string} />}

    //     <div className="grid grid-cols-2 gap-x-4 gap-y-4 w-528">
    //       {model?.fields?.map((field) => (
    //         <FieldSwitch
    //           key={field.id}
    //           field={field}
    //           values={values}
    //           setValues={setValues}
    //           relation={field.relation}
    //           error={errors?.[field.physical_name]}
    //         />
    //       ))}

    //       <div className="col-span-2">
    //         <InputMessage type="error" error={errors?.generic} />
    //       </div>
    //     </div>

    //     <div className="flex flex-row space-x-4">
    //       <Button className="w-full" variant="secondary">
    //         Annulla
    //       </Button>
    //       <Button
    //         className="w-full"
    //         type="submit"
    //         loading={contentSheetState.action && formState[contentSheetState.action]?.isLoading}
    //       >
    //         Salva
    //       </Button>
    //     </div>
    //   </fetcher.Form>

    //   {children}
    // </SideSheet>
  );
}

// const getValues = (
//   action: Actions.ADD_CONTENT | Actions.EDIT_CONTENT | undefined,
//   fields: Array<FieldType> | undefined,
//   row: { [key: string]: unknown } | undefined,
// ) => {
//   if (action !== Actions.EDIT_CONTENT) return {};
//   if (!fields || !row) return {};

//   const values: { [key: string]: unknown } = {};
//   fields.forEach(
//     (field) => (values[field.physical_name] = action === Actions.EDIT_CONTENT && !!row ? row[field.physical_name] : ""),
//   );

//   return values;
// };
