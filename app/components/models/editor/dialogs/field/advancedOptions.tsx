import type { ModelType } from "~/interfaces/models/model.type";
import { FieldTypes } from "~/data/fields.data";
import Select from "~/components/core/select";
import Radio from "~/components/core/radio";
import { useEffect, useState } from "react";
import relationTypesConstants from "~/constants/relationTypes.constants";
import type { FieldType } from "~/interfaces/fields/field.type";
import { useParams } from "@remix-run/react";
import Input from "~/components/core/input";
import InputMessage from "~/components/ui/inputMessage";

type Props = {
  type: FieldTypes;
  models?: Array<ModelType>;
  field?: FieldType;
  errors?: { [key: string]: string };
  disabled?: boolean;
};

export default function AdvancedOptions({
  type,
  models = [],
  field,
  errors = {},
  disabled = false,
}: Props) {
  const params = useParams();

  const [placeholder, setPlaceholder] = useState<string>(
    field?.placeholder || ""
  );
  const [multipleValues, setMultipleValues] = useState<boolean>(
    field?.multiple_values || false
  );
  const [numberType, setNumberType] = useState<number>(
    field?.type || FieldTypes.NUMBER
  );
  const [relationModel, setRelationModel] = useState<
    Array<{
      id: number;
      label: string;
    }>
  >(
    field?.relation?.relation_model_id
      ? [
          {
            id:
              models.find(
                (model) => model.id === field.relation.relation_model_id
              )?.id ?? 0,
            label:
              models.find(
                (model) => model.id === field.relation.relation_model_id
              )?.logical_name ?? "",
          },
        ]
      : [{ id: models[0]?.id || 0, label: models[0]?.physical_name }]
  );

  const [relationType, setRelationType] = useState<number>(
    relationTypesConstants.find(
      (currentRelationType) =>
        currentRelationType.value === field?.relation?.relation_type
    )?.id || 0
  );

  const [selectedModelFields, setSelectedModelFields] = useState<
    Array<FieldType>
  >([]);

  const [relationLabel, setRelationLabel] = useState<
    Array<{ id: number; label: string }>
  >([{ id: 0, label: "" }]);

  useEffect(() => {
    if (type === FieldTypes.RELATION) {
      const model = models.find((model) => model.id === relationModel[0].id);
      if (model) {
        fetch(`/api/${params.projectSlug}/models/${model.physical_name}`).then(
          (response) => {
            response.json().then(({ data }) => {
              setSelectedModelFields(data.fields);
            });
          }
        );
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
        <div>
          <input type="hidden" name="placeholder" value={placeholder} />

          <Input
            type="text"
            label="Placeholder"
            value={placeholder}
            setValue={setPlaceholder}
            placeholder="Placeholder"
            info="Inserisci il placeholder da visualizzare se il campo è vuoto."
          />

          <div className="h-1" />
          <InputMessage type="error" error={errors.placeholder} />
        </div>
      );

    case FieldTypes.NUMBER:
    case FieldTypes.DECIMAL_NUMBER:
      return (
        <div className="space-y-4">
          <input type="hidden" name="placeholder" value={placeholder} />

          <div>
            <Input
              type="text"
              label="Placeholder"
              value={placeholder}
              setValue={setPlaceholder}
              placeholder="Placeholder"
              info="Inserisci il placeholder da visualizzare se il campo è vuoto."
            />

            <div className="h-1" />
            <InputMessage type="error" error={errors.placeholder} />
          </div>
          <Radio
            name="number_type"
            label="Tipo di numero"
            options={[
              { id: FieldTypes.NUMBER, label: "Numero intero" },
              { id: FieldTypes.DECIMAL_NUMBER, label: "Numero decimale" },
            ]}
            value={numberType}
            setValue={setNumberType}
            disabled={disabled}
          />
        </div>
      );

    case FieldTypes.MEDIA:
      return (
        <Radio
          name="multiple_values"
          label="Valori multipli"
          info="Seleziona se vuoi che il campo accetti più di un valore."
          options={[
            { id: 0, label: "Singolo" },
            { id: 1, label: "Multiplo" },
          ]}
          value={multipleValues ? 1 : 0}
          setValue={(value) => setMultipleValues(value === 1)}
          disabled={disabled}
        />
      );

    case FieldTypes.RELATION:
      return (
        <div className="space-y-4">
          <input
            type="hidden"
            name="relation_model_id"
            value={relationModel[0].id}
          />
          <input
            type="hidden"
            name="relation_label_field_id"
            value={relationLabel[0].id}
          />
          <input
            type="hidden"
            name="relation_type"
            value={relationTypesConstants[relationType].value}
          />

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
            <InputMessage type="error" error={errors.relationModelId} />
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
            <InputMessage type="error" error={errors.relationLabelFieldId} />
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
