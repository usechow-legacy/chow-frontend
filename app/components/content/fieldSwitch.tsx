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
import { CalendarIcon } from "@radix-ui/react-icons";
import { Calendar } from "../ui/calendar";
import { format } from "date-fns";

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

    case FieldTypes.MEDIA:
      return (
        <div>Media</div>
        // <div className="col-span-2">
        //   <Label>
        //     <div className="flex flex-row justify-center">
        //       {currentField.logical_name}
        //       {currentField.required && <span className="text-error ml-0.5">*</span>}
        //     </div>
        //   </Label>

        //   <input
        //     type="hidden"
        //     name={currentField.physical_name}
        //     value={
        //       !selectMediaDialogState.medias[currentField.physical_name]
        //         ? []
        //         : selectMediaDialogState.medias[currentField.physical_name].map((f) => f.id).join(",")
        //     }
        //   />

        //   <input type="hidden" name={currentField.physical_name} value={[]} />

        //   {selectMediaDialogState.medias[currentField.physical_name] &&
        //   selectMediaDialogState.medias[currentField.physical_name].length > 0 ? (
        //     <div className="flex flex-col p-2 space-y-2 rounded-lg bg-gray-94">
        //       {selectMediaDialogState.medias[currentField.physical_name]?.map((file) => (
        //         <div
        //           key={file.name}
        //           className="flex flex-col w-full p-4 space-y-4 bg-white border rounded-lg border-gray-84"
        //         >
        //           <div className="flex flex-row items-center justify-between w-full space-x-2">
        //             <div className="flex flex-row items-center justify-center space-x-2">
        //               <HiOutlinePhoto />

        //               <p className="text-sm font-medium text-black text-opacity-70">{file.name}</p>
        //             </div>

        //             <HiXMark
        //               size={16}
        //               className="cursor-pointer stroke-1"
        //               onClick={() => {
        //                 selectMediaDialogState.setMedias(
        //                   currentField.physical_name,
        //                   selectMediaDialogState.medias[currentField.physical_name]?.filter((f) => f.id !== file.id),
        //                 );
        //               }}
        //             />
        //           </div>
        //         </div>
        //       ))}
        //     </div>
        //   ) : (
        //     <button
        //       className="flex flex-col items-center justify-center w-full h-32 bg-white border rounded-lg border-gray-84"
        //       type="button"
        //       onClick={() => {
        //         selectMediaDialogState.setIsOpenAndFieldAndMultiple(
        //           true,
        //           currentField.physical_name,
        //           currentField.multiple_values ?? false,
        //         );
        //       }}
        //     >
        //       <HiPlus className="stroke-1 text-gray-40" size={24} />
        //       <p className="font-semibold text-gray-40">Carica un file</p>
        //     </button>
        //   )}
        // </div>
      );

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
