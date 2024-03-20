// import { type Dispatch, type SetStateAction } from "react";
import { FieldTypes } from "~/data/fields.data";
import type { FieldType } from "~/interfaces/fields/field.type";
// import SelectWithFetcher from "./selectWithFetcher";
// import { useParams } from "@remix-run/react";
// import { Label } from "../core/label";
// import useContentStore from "~/store/content.store";
// import { HiOutlinePhoto, HiPlus, HiXMark } from "react-icons/hi2";
// import InputMessage from "../ui/inputMessage";
// import { RelationTypes } from "~/constants/relationTypes.constants";
// import _ from "lodash";
import { Input } from "../ui/input";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { UseFormReturn } from "react-hook-form";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { cn } from "~/lib/utils";
import { CalendarIcon, PlusIcon } from "@radix-ui/react-icons";
import { Calendar } from "../ui/calendar";
import { format } from "date-fns";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import useMediaStore from "~/store/media.store";
import dayjs from "dayjs";
import { Muted, Paragraph } from "../typography";

// type ListElementType = {
//   id: number;
//   label: string;
// };

// type RelationDataType = {
//   label: string;
//   values: Array<{ [key: string]: unknown }>;
// };

type Props = {
  form: UseFormReturn<Record<string, string | number>, any, undefined>;
  currentField: FieldType;
};

export default function FieldSwitch({ form, currentField }: Props) {
  const { files } = useMediaStore((state) => state);

  // const params = useParams();

  // const { selectMediaDialogState } = useContentStore((state) => state);

  // useEffect(() => {
  //   if (contentSheetState.isOpen) {
  //     selectMediaDialogState.setMedias(field.physical_name, values[field.physical_name] as Array<MediaType>);
  //   } else {
  //     selectMediaDialogState.setMedias(field.physical_name, []);
  //   }
  // }, [contentSheetState.isOpen]);

  // useEffect(() => {
  //   if (richTextEditorDialogState.isOpen) {
  //     if (
  //       field.type === FieldTypes.FORMATTED_TEXT &&
  //       contentSheetState.action === Actions.EDIT_CONTENT &&
  //       values[field.physical_name]
  //     ) {
  //       richTextEditorDialogState.setText(field.physical_name, values[field.physical_name] as string);
  //     }
  //   } else {
  //     richTextEditorDialogState.setText(field.physical_name, "");
  //   }
  // }, [richTextEditorDialogState.isOpen]);

  switch (currentField.type) {
    case FieldTypes.TEXT:
      return (
        <FormField
          control={form.control}
          name={currentField.physical_name}
          render={({ field }) => (
            <FormItem>
              <FormLabel>{currentField.logical_name}</FormLabel>
              <FormControl>
                <Input placeholder={currentField.placeholder} {...field} />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />
      );

    case FieldTypes.FORMATTED_TEXT:
      return (
        <div>Testo formattato</div>
        // <div className={source === "models" ? "col-span-2" : "col-span-1"}>
        //   <input
        //     type="hidden"
        //     name={field.physical_name}
        //     value={richTextEditorDialogState.text[field.physical_name] || ""}
        //   />
        //   <Label>
        //     {field.logical_name}
        //     {field.required && <span className="text-error ml-0.5">*</span>}
        //   </Label>
        //   <button
        //     type="button"
        //     className="w-full px-8 py-2 text-sm font-semibold text-black uppercase rounded-lg outline-none bg-gray-94 text-opacity-70 hover:bg-gray-84"
        //     onClick={() => {
        //       richTextEditorDialogState.setIsOpenAndFieldPhysicalName(true, field.physical_name);
        //     }}
        //   >
        //     Apri editor
        //   </button>
        // </div>
      );

    case FieldTypes.EMAIL:
      return (
        <FormField
          control={form.control}
          name={currentField.physical_name}
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel>{currentField.logical_name}</FormLabel>
              <FormControl>
                <Input type="email" placeholder={currentField.placeholder} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );

    case FieldTypes.HIDDEN_TEXT:
      return (
        <FormField
          control={form.control}
          name={currentField.physical_name}
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel>{currentField.logical_name}</FormLabel>
              <FormControl>
                <Input type="password" placeholder={currentField.placeholder} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );

    case FieldTypes.NUMBER:
    case FieldTypes.DECIMAL_NUMBER:
      return (
        <FormField
          control={form.control}
          name={currentField.physical_name}
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel>{currentField.logical_name}</FormLabel>
              <FormControl>
                <Input type="number" placeholder={currentField.placeholder} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );

    case FieldTypes.DATE:
      return (
        <FormField
          control={form.control}
          name={currentField.physical_name}
          render={({ field }) => (
            <FormItem>
              <FormLabel>{currentField.logical_name}</FormLabel>

              <div>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={"outline"}
                        className={cn("w-full pl-3 text-left font-normal", !field.value && "text-muted-foreground")}
                      >
                        {field.value ? format(field.value, "PPP") : <span>{currentField.placeholder}</span>}
                        <CalendarIcon className="w-4 h-4 ml-auto opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      // selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
      );

    case FieldTypes.MEDIA: {
      const selectedFiles =
        (form.watch(currentField.physical_name) as string) &&
        (form.watch(currentField.physical_name) as string).length > 0
          ? (form.watch(currentField.physical_name) as string)?.split(",")
          : [];

      return (
        <Dialog>
          <DialogTrigger className="col-span-2">
            <FormField
              control={form.control}
              name={currentField.physical_name}
              render={({ field }) => (
                <FormItem className="flex flex-col items-start mt-1">
                  <FormLabel>{currentField.logical_name}</FormLabel>
                  <FormControl>
                    <Button variant="outline" className="flex w-full py-8 space-x-1">
                      {field.value ? (
                        <span>{(field.value as string).split(",").length} file selezionati</span>
                      ) : (
                        <>
                          <PlusIcon />
                          <span>Seleziona un file</span>
                        </>
                      )}
                    </Button>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </DialogTrigger>

          <DialogContent className="w-2/3 gap-0 max-w-none">
            <DialogHeader>
              <DialogTitle>I tuoi media</DialogTitle>
              <DialogDescription>Seleziona uno o più file da associare a questo campo</DialogDescription>
            </DialogHeader>

            {files.length === 0 ? (
              <div className="flex items-center justify-center w-full h-48">Non è stato caricato nessun file.</div>
            ) : (
              <div className="grid grid-cols-3 mt-4 overflow-scroll overflow-y-auto max-h-96 gap-x-4 gap-y-6">
                {files.map((file) => (
                  <div
                    key={file.id}
                    className={`flex p-4 space-y-2 cursor-pointer flex-col w-full rounded-md border-2 border-muted bg-popover py-3 hover:bg-accent hover:text-accent-foreground  ${selectedFiles.includes(file.id.toString()) ? "border-primary" : ""}`}
                    onClick={() => {
                      if (currentField.multiple_values) {
                        if (selectedFiles.includes(file.id.toString())) {
                          const index = selectedFiles.indexOf(file.id.toString());
                          selectedFiles.splice(index, 1);
                        } else {
                          selectedFiles.push(file.id.toString());
                        }
                      } else {
                        selectedFiles.splice(0, selectedFiles.length, file.id.toString());
                      }

                      console.log(currentField);

                      form.setValue(currentField.physical_name, selectedFiles.join(","));
                    }}
                  >
                    <img
                      src={file.url}
                      alt={file.name}
                      className="object-contain rounded-md aspect-video bg-zinc-100"
                    />

                    <div className="overflow-hidden">
                      <Paragraph>{file.name}</Paragraph>
                      <Muted>{dayjs(file.created_at).format("DD MMM YYYY")}</Muted>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <DialogFooter className="mt-4">
              <Button variant="outline">Annulla</Button>
              {files.length > 0 && <Button>Seleziona</Button>}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      );
    }

    case FieldTypes.RELATION: {
      // const isManyToMany = currentField.relation.relation_type === RelationTypes.MANY_TO_MANY;

      return (
        <div>relazione</div>
        // <div>
        //   <input
        //     type="hidden"
        //     name={currentField.physical_name}
        //     value={
        //       (values[currentField.physical_name] as RelationDataType)?.values &&
        //       _.isArray((values[currentField.physical_name] as RelationDataType)?.values)
        //         ? (values[currentField.physical_name] as RelationDataType)?.values
        //             .map((element) => element.id)
        //             .join(",")
        //         : ""
        //     }
        //   />
        //   <SelectWithFetcher
        //     label={currentField.logical_name}
        //     url={`/api/${params.projectSlug}/models/${params.slug}/relation/${currentField.id}`}
        //     labelFieldName={relation?.physical_name ?? "id"}
        //     selected={_getSelectedValues(values[currentField.physical_name], currentField.relation.physical_name)}
        //     setSelected={(valuesToAdd) => {
        //       setValues({
        //         ...values,
        //         [currentField.physical_name]: {
        //           label: currentField.relation.physical_name,
        //           values: [...valuesToAdd],
        //         },
        //       });
        //     }}
        //     required={currentField.required}
        //     multiple={isManyToMany}
        //   />

        //   <InputMessage type="error" error={error} />
        // </div>
      );
    }

    default:
      return <div>Non supportato</div>;
  }
}

// type GetSelectedValueType = (relationData: unknown, label: string) => Array<ListElementType>;

// const _getSelectedValues: GetSelectedValueType = (relationData, label) => {
//   if (!relationData && !(relationData as RelationDataType)?.values) return [];
//   const values = (relationData as RelationDataType).values;

//   if (!values) return [];

//   const result = values.map((value) => ({
//     id: value.id as number,
//     label: (value.label as string) ?? (value[label] as string),
//   }));

//   return result;
// };
