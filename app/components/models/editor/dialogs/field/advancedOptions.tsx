import { useEffect, useState } from "react";
import { useParams } from "@remix-run/react";
import { UseFormReturn } from "react-hook-form";
import type { ModelType } from "~/interfaces/models/model.type";
import { FieldTypes } from "~/data/fields.data";
import type { FieldType } from "~/interfaces/fields/field.type";
import { Input } from "~/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select";
import { FieldSchemaType } from "~/schemas/field.schema";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "~/components/ui/form";
import { Muted } from "~/components/typography";
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group";
import relationTypesConstants from "~/constants/relationTypes.constants";
import mediaTypesConstants from "~/constants/mediaTypes.constants";
import numberTypesConstants from "~/constants/numberTypes.constants";

type Props = {
  form: UseFormReturn<FieldSchemaType>;
  type: FieldTypes;
  models?: Array<ModelType>;
  disabled?: boolean;
};

export default function AdvancedOptions({ form, type, models = [], disabled = false }: Props) {
  const params = useParams();

  const relationModel = form.watch("relationModel");
  const [selectedModelFields, setSelectedModelFields] = useState<Array<FieldType>>([]);

  useEffect(() => {
    if (type === FieldTypes.RELATION && relationModel && !isNaN(parseInt(relationModel))) {
      const model = models.find((model) => model.id === parseInt(relationModel));
      if (model) {
        fetch(`/api/${params.projectSlug}/models/${model.physical_name}`).then((response) => {
          response.json().then(({ data }) => {
            setSelectedModelFields(data.fields);
          });
        });
      }
    }
  }, [relationModel]);

  switch (type) {
    case FieldTypes.TEXT:
    case FieldTypes.FORMATTED_TEXT:
    case FieldTypes.EMAIL:
    case FieldTypes.HIDDEN_TEXT:
    case FieldTypes.DATE:
      return (
        <FormField
          control={form.control}
          name="placeholder"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Placeholder</FormLabel>
              <FormControl>
                <Input placeholder="Placeholder" {...field} />
              </FormControl>

              <FormMessage>{form.formState.errors.root?.message}</FormMessage>
            </FormItem>
          )}
        />
      );

    case FieldTypes.NUMBER:
    case FieldTypes.DECIMAL_NUMBER:
      return (
        <>
          <FormField
            control={form.control}
            name="placeholder"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Placeholder</FormLabel>
                <FormControl>
                  <Input placeholder="Placeholder" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {!disabled && (
            <FormField
              control={form.control}
              name="decimalNumber"
              render={({ field }) => (
                <FormItem className="space-y-0">
                  <FormLabel>Tipo di numero</FormLabel>
                  <FormControl>
                    <RadioGroup onValueChange={field.onChange} className="grid grid-cols-2">
                      {numberTypesConstants.map((numberTypes) => (
                        <FormItem key={numberTypes.id} className="flex items-center">
                          <FormControl>
                            <RadioGroupItem value={numberTypes.value} className="sr-only peer" />
                          </FormControl>
                          <FormLabel className="flex flex-col w-full items-center justify-between rounded-md border-2 border-muted bg-popover py-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                            {numberTypes.label}
                          </FormLabel>
                        </FormItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage className="pt-2" />
                </FormItem>
              )}
            />
          )}
        </>
      );

    case FieldTypes.MEDIA:
      return (
        !disabled && (
          <FormField
            control={form.control}
            name="multipleValues"
            render={({ field }) => (
              <FormItem className="space-y-0">
                <FormLabel>Media multipli</FormLabel>
                <FormControl>
                  <RadioGroup onValueChange={field.onChange} className="grid grid-cols-2">
                    {mediaTypesConstants.map((mediaType) => (
                      <FormItem key={mediaType.id} className="flex items-center">
                        <FormControl>
                          <RadioGroupItem value={mediaType.value} className="sr-only peer" />
                        </FormControl>
                        <FormLabel className="flex flex-col w-full items-center justify-between rounded-md border-2 border-muted bg-popover py-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                          {mediaType.label}
                        </FormLabel>
                      </FormItem>
                    ))}
                  </RadioGroup>
                </FormControl>
                <FormMessage className="pt-2" />
              </FormItem>
            )}
          />
          // <FormField
          //   control={form.control}
          //   name="multipleValues"
          //   render={({ field }) => (
          //     <FormItem className="flex flex-row items-center justify-between p-3 border rounded-lg shadow-sm">
          //       <div className="space-y-0.5">
          //         <FormLabel>Media multipli</FormLabel>
          //         <FormDescription>Questo campo può contenere più file</FormDescription>
          //       </div>
          //       <FormControl>
          //         <Switch checked={field.value} onCheckedChange={field.onChange} />
          //       </FormControl>
          //       <FormMessage>{form.formState.errors.root?.message}</FormMessage>
          //     </FormItem>
          //   )}
          // />
        )
      );

    case FieldTypes.RELATION:
      return (
        !disabled && (
          <>
            <div className="flex flex-row space-x-2">
              <FormField
                control={form.control}
                name="relationModel"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel>Modello</FormLabel>
                    <Select onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger disabled={disabled}>
                          <SelectValue placeholder="Seleziona un modello" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {models.map((model) => (
                          <SelectItem key={model.id} value={model.id.toString()}>
                            {model.logical_name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="relationLabel"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel>Label relazione</FormLabel>
                    <Select onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger disabled={disabled}>
                          <SelectValue placeholder="Seleziona un campo" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {!selectedModelFields || selectedModelFields.length === 0 ? (
                          <div className="flex items-center justify-center py-2">
                            <Muted>Nessun campo</Muted>
                          </div>
                        ) : (
                          selectedModelFields?.map((field) => (
                            <SelectItem key={field.id} value={field.id.toString()}>
                              {field.logical_name}
                            </SelectItem>
                          ))
                        )}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="relationType"
              render={({ field }) => (
                <FormItem className="space-y-0">
                  <FormLabel>Tipo di relazione</FormLabel>
                  <FormControl>
                    <RadioGroup onValueChange={field.onChange} className="grid grid-cols-3">
                      {relationTypesConstants.map((relationType) => (
                        <FormItem key={relationType.id} className="flex items-center">
                          <FormControl>
                            <RadioGroupItem value={relationType.value} className="sr-only peer" />
                          </FormControl>
                          <FormLabel className="flex flex-col w-full items-center justify-between rounded-md border-2 border-muted bg-popover py-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                            {relationType.label}
                          </FormLabel>
                        </FormItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage className="pt-2" />
                </FormItem>
              )}
            />
          </>
        )
      );

    default:
      return <>Campo non supportato</>;
  }
}
