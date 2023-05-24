import type { ModelType } from "~/interfaces/models/model.type";
import { FieldTypes } from "~/data/fields.data";
import Select from "~/components/core/select";
import Radio from "~/components/core/radio";
import { useState } from "react";
import relationTypesConstants from "~/constants/relationTypes.constants";

type Props = {
  type: FieldTypes;
  models?: Array<ModelType>;
};

export default function AdvancedOptions({ type, models = [] }: Props) {
  const [multipleValues, setMultipleValues] = useState<number>(0);
  const [relationModel, setRelationModel] = useState<number>(models[0].id);
  const [relationType, setRelationType] = useState<number>(
    relationTypesConstants[0].id
  );

  switch (type) {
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
          value={multipleValues}
          setValue={setMultipleValues}
        />
      );

    case FieldTypes.RELATION:
      return (
        <div className="space-y-4">
          <input type="hidden" name="relation_model_id" value={relationModel} />
          <input
            type="hidden"
            name="relation_type"
            value={relationTypesConstants[relationType].value}
          />

          <Select
            label="Modello"
            values={models.map((model) => ({
              id: model.id,
              label: model.logical_name,
            }))}
            selected={relationModel}
            setSelected={setRelationModel}
          />
          <Radio
            name="relation_type_radio"
            label="Tipo di relazione"
            info="Seleziona il tipo della relazione."
            options={relationTypesConstants}
            value={relationType}
            setValue={setRelationType}
          />
        </div>
      );

    default:
      return <>Testo semplice</>;
  }
}
