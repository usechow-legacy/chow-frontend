import type { ModelType } from "~/interfaces/models/model.type";
import { FieldTypes } from "~/data/fields.data";
import Select from "~/components/core/select";
import Radio from "~/components/core/radio";
import { useEffect, useState } from "react";
import relationTypesConstants from "~/constants/relationTypes.constants";
import type { FieldType } from "~/interfaces/fields/field.type";
import { useParams } from "@remix-run/react";
import { Error } from "~/components/typography";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Switch } from "~/components/ui/switch";

type Props = {
  type: FieldTypes;
  models?: Array<ModelType>;
  field?: FieldType;
  errors?: { [key: string]: string };
  disabled?: boolean;
};

export default function AdvancedOptions({ type, models = [], field, errors = {}, disabled = false }: Props) {
  const params = useParams();

  const [placeholder, setPlaceholder] = useState<string>(field?.placeholder || "");
  const [multipleValues, setMultipleValues] = useState<boolean>(field?.multiple_values || false);
  const [numberType, setNumberType] = useState<number>(field?.type || FieldTypes.NUMBER);
  const [relationModel, setRelationModel] = useState<
    Array<{
      id: number;
      label: string;
    }>
  >(
    field?.relation?.relation_model_id
      ? [
          {
            id: models.find((model) => model.id === field.relation.relation_model_id)?.id ?? 0,
            label: models.find((model) => model.id === field.relation.relation_model_id)?.logical_name ?? "",
          },
        ]
      : [{ id: models[0]?.id || 0, label: models[0]?.physical_name }],
  );

  const [relationType, setRelationType] = useState<number>(
    relationTypesConstants.find((currentRelationType) => currentRelationType.value === field?.relation?.relation_type)
      ?.id || 0,
  );

  const [selectedModelFields, setSelectedModelFields] = useState<Array<FieldType>>([]);

  const [relationLabel, setRelationLabel] = useState<Array<{ id: number; label: string }>>([{ id: 0, label: "" }]);

  useEffect(() => {
    if (type === FieldTypes.RELATION) {
      const model = models.find((model) => model.id === relationModel[0].id);
      if (model) {
        fetch(`/api/${params.projectSlug}/models/${model.physical_name}`).then((response) => {
          response.json().then(({ data }) => {
            setSelectedModelFields(data.fields);
          });
        });
      }
    }
  }, [relationModel]);

  useEffect(() => {
    if (selectedModelFields || selectedModelFields[0]) {
      setRelationLabel([
        {
          id: selectedModelFields[0]?.id || 0,
          label: selectedModelFields[0]?.logical_name || "",
        },
      ]);
    }
  }, [selectedModelFields]);

  switch (type) {
    case FieldTypes.TEXT:
    case FieldTypes.FORMATTED_TEXT:
    case FieldTypes.EMAIL:
    case FieldTypes.HIDDEN_TEXT:
    case FieldTypes.DATE:
      return (
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="placeholder">Placeholder</Label>

          <Input
            type="text"
            placeholder="Placeholder"
            value={placeholder}
            onChange={(event) => setPlaceholder(event.target.value)}
          />

          <Error>{errors.placeholder}</Error>
        </div>
      );

    case FieldTypes.NUMBER:
    case FieldTypes.DECIMAL_NUMBER:
      return (
        <div className="space-y-2">
          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="placeholder">Placeholder</Label>

            <Input
              type="text"
              value={placeholder}
              onChange={(event) => setPlaceholder(event.target.value)}
              placeholder="Placeholder"
            />

            <Error>{errors.placeholder}</Error>
          </div>

          <div className="flex flex-row items-center justify-between space-x-2">
            <Label htmlFor="decimal_number">Questo campo può contenere valori decimali</Label>
            <Switch name="decimal_number" />
          </div>
        </div>
      );

    case FieldTypes.MEDIA:
      return (
        <div className="flex flex-row items-center justify-between space-x-2">
          <Label htmlFor="multiple_values">Questo campo può contenere valori multipli</Label>
          <Switch name="multiple_values" />
        </div>
      );

    case FieldTypes.RELATION:
      return (
        <div className="space-y-4">
          <input type="hidden" name="relation_model_id" value={relationModel[0].id} />
          <input type="hidden" name="relation_label_field_id" value={relationLabel[0].id} />
          <input type="hidden" name="relation_type" value={relationTypesConstants[relationType].value} />

          <div>
            <Select
              label="Modello"
              values={models.map((model) => ({
                id: model.id,
                label: model.logical_name,
              }))}
              selected={relationModel}
              setSelected={setRelationModel}
              disabled={disabled}
            />

            <div className="h-1" />
            <Error>{errors.relationModelId}</Error>
          </div>

          <div>
            <Select
              label="Label relazione"
              values={selectedModelFields?.map((field) => ({
                id: field.id,
                label: field.logical_name,
              }))}
              selected={relationLabel}
              setSelected={setRelationLabel}
            />

            <div className="h-1" />

            <Error>{errors.relationLabelFieldId}</Error>
          </div>

          <Radio
            name="relation_type_radio"
            label="Tipo di relazione"
            info="Seleziona il tipo della relazione."
            options={relationTypesConstants}
            value={relationType}
            setValue={setRelationType}
            disabled={disabled}
          />
        </div>
      );

    default:
      return <>Campo non supportato</>;
  }
}
