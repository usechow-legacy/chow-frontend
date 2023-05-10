import type { ModelType } from "~/interfaces/models/model.type";
import { FieldTypes } from "~/data/fields.data";
import Select from "~/components/core/select";
import Radio from "~/components/core/radio";
import { useState } from "react";

type Props = {
  type: FieldTypes;
  models?: Array<ModelType>;
};

export default function AdvancedOptions({ type, models = [] }: Props) {
  const [multipleValues, setMultipleValues] = useState<number>(0);
  const [relationType, setRelationType] = useState<number>(0);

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
          <Select label="Modello" models={models} />
          <Radio
            name="relation_type"
            label="Tipo di relazione"
            info="Seleziona il tipo della relazione."
            options={[
              {
                id: 0,
                label: "1 x 1",
              },
              {
                id: 1,
                label: "1 x N",
              },
              {
                id: 2,
                label: "N x N",
              },
            ]}
            value={relationType}
            setValue={setRelationType}
          />
        </div>
      );

    default:
      return <>Testo semplice</>;
  }
}
