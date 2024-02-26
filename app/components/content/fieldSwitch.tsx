import { useEffect, type Dispatch, type SetStateAction } from "react";
import { FieldTypes } from "~/data/fields.data";
import type { FieldType } from "~/interfaces/fields/field.type";
import Input from "../core/input";
import SelectWithFetcher from "./selectWithFetcher";
import { useParams, useSearchParams } from "@remix-run/react";
import useWysiwygState from "~/store/wyiwyg.store";
import { Label } from "../core/label";
import useContentStore from "~/store/content.store";
import { HiOutlinePhoto, HiPlus, HiXMark } from "react-icons/hi2";
import InputMessage from "../ui/inputMessage";
import { RelationTypes } from "~/constants/relationTypes.constants";
import { isArray } from "lodash";
import { type MediaType } from "~/interfaces/media.type";

type ListElementType = {
  id: number;
  label: string;
};

type RelationDataType = {
  label: string;
  values: Array<{ [key: string]: unknown }>;
};

type Props = {
  field: FieldType;
  values: { [key: string]: unknown };
  setValues: Dispatch<SetStateAction<{ [key: string]: unknown }>>;
  relation?: { id: number; physical_name: string };
  source?: "models" | "pages";
  error?: string;
};

export default function FieldSwitch({
  field,
  values,
  setValues,
  relation,
  source = "models",
  error = undefined,
}: Props) {
  const params = useParams();
  const [searchParams] = useSearchParams();
  const text = useWysiwygState((state) => state.text);
  const setText = useWysiwygState((state) => state.setText);

  const {
    contentSheetState,
    richTextEditorDialogState,
    selectMediaDialogState,
  } = useContentStore((state) => state);

  useEffect(() => {
    if (contentSheetState.isOpen) {
      selectMediaDialogState.setMedias(
        field.physical_name,
        values[field.physical_name] as Array<MediaType>
      );
    } else {
      selectMediaDialogState.setMedias(field.physical_name, []);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contentSheetState.isOpen]);

  switch (field.type) {
    case FieldTypes.TEXT:
      return (
        <div className={source === "models" ? "w-64" : "w-full"}>
          <Input
            label={field.logical_name}
            type="text"
            name={field.physical_name}
            placeholder={field.placeholder || field.logical_name}
            value={values[field.physical_name] as string}
            setValue={(value) => {
              setValues({
                ...values,
                [field.physical_name]: value,
              });
            }}
            required={field.required}
            error={error}
          />
        </div>
      );

    case FieldTypes.FORMATTED_TEXT:
      if (
        text[searchParams.get("id")!]?.[field.physical_name] === undefined &&
        values[field.physical_name]
      ) {
        setText(
          searchParams.get("id")!,
          field.physical_name,
          JSON.stringify(values[field.physical_name]) as string | undefined
        );
      }
      return (
        <div className={source === "models" ? "col-span-2" : "col-span-1"}>
          <input
            type="hidden"
            name={field.physical_name}
            value={text[searchParams.get("id")!]?.[field.physical_name] ?? ""}
          />
          <Label>
            {field.logical_name}
            {field.required && <span className="text-error ml-0.5">*</span>}
          </Label>
          <button
            type="button"
            className="w-full px-8 py-2 text-sm font-semibold text-black uppercase rounded-lg outline-none bg-gray-94 text-opacity-70 hover:bg-gray-84"
            onClick={() => {
              richTextEditorDialogState.setIsOpen(true);
            }}
          >
            Apri editor
          </button>
        </div>
      );

    case FieldTypes.EMAIL:
      return (
        <div className={source === "models" ? "w-64" : "w-full"}>
          <Input
            label={field.logical_name}
            type="email"
            name={field.physical_name}
            placeholder={field.placeholder || field.logical_name}
            value={values[field.physical_name] as string}
            setValue={(value) => {
              setValues({
                ...values,
                [field.physical_name]: value,
              });
            }}
            required={field.required}
            error={error}
          />
        </div>
      );

    case FieldTypes.HIDDEN_TEXT:
      return (
        <div className={source === "models" ? "w-64" : "w-full"}>
          <Input
            label={field.logical_name}
            type="password"
            name={field.physical_name}
            placeholder={field.placeholder || field.logical_name}
            value={values[field.physical_name] as string}
            setValue={(value) => {
              setValues({
                ...values,
                [field.physical_name]: value,
              });
            }}
            required={field.required}
            error={error}
          />
        </div>
      );

    case FieldTypes.NUMBER:
      return (
        <div className={source === "models" ? "w-64" : "w-full"}>
          <Input
            label={field.logical_name}
            type="number"
            name={field.physical_name}
            placeholder={field.placeholder || field.logical_name}
            value={values[field.physical_name] as string}
            setValue={(value) => {
              setValues({
                ...values,
                [field.physical_name]: value,
              });
            }}
            required={field.required}
            error={error}
          />
        </div>
      );

    case FieldTypes.DECIMAL_NUMBER:
      return (
        <div className={source === "models" ? "w-64" : "w-full"}>
          <Input
            label={field.logical_name}
            type="number"
            name={field.physical_name}
            placeholder={field.placeholder || field.logical_name}
            value={Number.parseFloat(values[field.physical_name] as string)
              .toFixed(2)
              .toString()}
            setValue={(value) => {
              setValues({
                ...values,
                [field.physical_name]: value,
              });
            }}
            required={field.required}
            error={error}
          />
        </div>
      );

    case FieldTypes.DATE:
      return (
        <div>
          <input
            type="hidden"
            name={field.physical_name}
            value={values[field.physical_name] as string}
          />
          {field.logical_name && (
            <Label>
              <div className="flex flex-row justify-center">
                {field.logical_name}
                {field.required && <span className="text-error ml-0.5">*</span>}
              </div>
            </Label>
          )}
          <input
            className="flex flex-row items-center w-64 px-4 py-3 text-sm border rounded-lg border-gray-84"
            type="date"
            name={`${field.physical_name}_date`}
            onChange={(e) => {
              setValues({
                ...values,
                [field.physical_name]: e.target.value,
              });
            }}
          />
        </div>
      );

    case FieldTypes.MEDIA:
      return (
        <div className={source === "models" ? "col-span-2" : "col-span-1"}>
          <Label>
            <div className="flex flex-row justify-center">
              {field.logical_name}
              {field.required && <span className="text-error ml-0.5">*</span>}
            </div>
          </Label>

          <input
            type="hidden"
            name={field.physical_name}
            value={
              !selectMediaDialogState.medias[field.physical_name]
                ? []
                : selectMediaDialogState.medias[field.physical_name]
                    .map((f) => f.id)
                    .join(",")
            }
          />

          <input type="hidden" name={field.physical_name} value={[]} />

          {selectMediaDialogState.medias[field.physical_name] &&
          selectMediaDialogState.medias[field.physical_name].length > 0 ? (
            <div className="flex flex-col p-2 space-y-2 rounded-lg bg-gray-94">
              {selectMediaDialogState.medias[field.physical_name]?.map(
                (file) => (
                  <div
                    key={file.name}
                    className="flex flex-col w-full p-4 space-y-4 bg-white border rounded-lg border-gray-84"
                  >
                    <div className="flex flex-row items-center justify-between w-full space-x-2">
                      <div className="flex flex-row items-center justify-center space-x-2">
                        <HiOutlinePhoto />

                        <p className="text-sm font-medium text-black text-opacity-70">
                          {file.name}
                        </p>
                      </div>

                      <HiXMark
                        size={16}
                        className="cursor-pointer stroke-1"
                        onClick={() => {
                          selectMediaDialogState.setMedias(
                            field.physical_name,
                            selectMediaDialogState.medias[
                              field.physical_name
                            ]?.filter((f) => f.id !== file.id)
                          );
                        }}
                      />
                    </div>
                  </div>
                )
              )}
            </div>
          ) : (
            <button
              className="flex flex-col items-center justify-center w-full h-32 bg-white border rounded-lg border-gray-84"
              type="button"
              onClick={() => {
                selectMediaDialogState.setIsOpenAndFieldAndMultiple(
                  true,
                  field.physical_name,
                  field.multiple_values ?? false
                );
              }}
            >
              <HiPlus className="stroke-1 text-gray-40" size={24} />
              <p className="font-semibold text-gray-40">Carica un file</p>
            </button>
          )}

          <InputMessage type="error" error={error} />
        </div>
      );

    case FieldTypes.RELATION: {
      const isManyToMany =
        field.relation.relation_type === RelationTypes.MANY_TO_MANY;

      return (
        <div>
          <input
            type="hidden"
            name={field.physical_name}
            value={
              (values[field.physical_name] as RelationDataType)?.values &&
              isArray((values[field.physical_name] as RelationDataType)?.values)
                ? (values[field.physical_name] as RelationDataType)?.values
                    .map((element) => element.id)
                    .join(",")
                : ""
            }
          />
          <SelectWithFetcher
            label={field.logical_name}
            url={`/api/${params.projectSlug}/models/${params.slug}/relation/${field.id}`}
            labelFieldName={relation?.physical_name ?? "id"}
            selected={_getSelectedValues(
              values[field.physical_name],
              field.relation.physical_name
            )}
            setSelected={(valuesToAdd) => {
              setValues({
                ...values,
                [field.physical_name]: {
                  label: field.relation.physical_name,
                  values: [...valuesToAdd],
                },
              });
            }}
            required={field.required}
            multiple={isManyToMany}
          />

          <InputMessage type="error" error={error} />
        </div>
      );
    }

    default:
      return <div>Non supportato</div>;
  }
}

type GetSelectedValueType = (
  relationData: unknown,
  label: string
) => Array<ListElementType>;

const _getSelectedValues: GetSelectedValueType = (relationData, label) => {
  if (!relationData && !(relationData as RelationDataType)?.values) return [];
  const values = (relationData as RelationDataType).values;

  if (!values) return [];

  const result = values.map((value) => ({
    id: value.id as number,
    label: (value.label as string) ?? (value[label] as string),
  }));

  return result;
};
