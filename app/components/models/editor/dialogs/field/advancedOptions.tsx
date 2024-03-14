import type { ModelType } from "~/interfaces/models/model.type";
import { FieldTypes } from "~/data/fields.data";
import { useEffect, useState } from "react";
import type { FieldType } from "~/interfaces/fields/field.type";
import { useParams } from "@remix-run/react";
import { Input } from "~/components/ui/input";
import { Switch } from "~/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "~/components/ui/select";
import { FieldSchemaType } from "~/schemas/field.schema";
import { UseFormReturn } from "react-hook-form";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "~/components/ui/form";
import { Muted } from "~/components/typography";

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
                <FormItem className="flex flex-row items-center justify-between p-3 border rounded-lg shadow-sm">
                  <div className="space-y-0.5">
                    <FormLabel>Numeri decimali</FormLabel>
                    <FormDescription>Questo campo può contenere numeri decimali</FormDescription>
                  </div>
                  <FormControl>
                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <FormMessage>{form.formState.errors.root?.message}</FormMessage>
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
              <FormItem className="flex flex-row items-center justify-between p-3 border rounded-lg shadow-sm">
                <div className="space-y-0.5">
                  <FormLabel>Media multipli</FormLabel>
                  <FormDescription>Questo campo può contenere più file</FormDescription>
                </div>
                <FormControl>
                  <Switch checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
                <FormMessage>{form.formState.errors.root?.message}</FormMessage>
              </FormItem>
            )}
          />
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
                <FormItem className="flex flex-row items-center justify-between p-3 border rounded-lg shadow-sm">
                  <div className="space-y-0.5">
                    <FormLabel>Associazioni multiple</FormLabel>
                    <FormDescription>Questo modello può essere associato a più elementi</FormDescription>
                  </div>
                  <FormControl>
                    <Switch disabled={disabled} checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <FormMessage>{form.formState.errors.root?.message}</FormMessage>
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
