import { useEffect, type Dispatch, type SetStateAction } from "react";
import { FieldTypes } from "~/data/fields.data";
import type { FieldType } from "~/interfaces/fields/field.type";
import Input from "../core/input";
import SelectWithFetcher from "./selectWithFetcher";
import { useParams, useSearchParams } from "@remix-run/react";
import { isArray, isObject } from "lodash";
import useWysiwygState from "~/store/wyiwyg.store";
import { Label } from "../core/label";
import useContentStore from "~/store/content.store";
import {
  HiArrowsRightLeft,
  HiOutlinePhoto,
  HiPlus,
  HiXMark,
} from "react-icons/hi2";
import InputMessage from "../ui/inputMessage";
import { RelationTypes } from "~/constants/relationTypes.constants";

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
    selectMediaDialogState.setMedias(field.physical_name, []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contentSheetState.isOpen]);

  useEffect(() => {
    console.log(values);
  }, [values]);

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
            className="w-64 flex flex-row items-center px-4 py-3 border border-gray-84 rounded-lg text-sm"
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
            <div className="flex flex-col p-2 bg-gray-94 space-y-2 rounded-lg">
              {selectMediaDialogState.medias[field.physical_name]?.map(
                (file) => (
                  <div
                    key={file.name}
                    className="w-full border border-gray-84 p-4 rounded-lg flex flex-col space-y-4 bg-white"
                  >
                    <div className="flex flex-row space-x-2 justify-between items-center w-full">
                      <div className="flex flex-row space-x-2 justify-center items-center">
                        <HiOutlinePhoto />

                        <p className="text-black text-opacity-70 text-sm font-medium">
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
              className="flex flex-col bg-white border border-gray-84 rounded-lg w-full h-32 items-center justify-center"
              type="button"
              onClick={() => {
                selectMediaDialogState.setIsOpenAndFieldAndMultiple(
                  true,
                  field.physical_name,
                  field.multiple_values ?? false
                );
              }}
            >
              <HiPlus className="text-gray-40 stroke-1" size={24} />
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
              _getSelectChoosenValue(values[field.physical_name] as any) || ""
            }
          />
          <SelectWithFetcher
            label={field.logical_name}
            url={`/api/${params.projectSlug}/models/${params.slug}/relation/${field.id}`}
            labelFieldName={relation?.physical_name ?? "id"}
            selected={_getSelectChoosenValue(
              values[field.physical_name] as any
            )}
            setSelected={(value) => {
              if (isManyToMany) {
                if (isArray(values[field.physical_name])) {
                  if (
                    !(values[field.physical_name] as Array<number>).includes(
                      value
                    )
                  ) {
                    setValues({
                      ...values,
                      [field.physical_name]: [
                        ...(values[field.physical_name] as Array<number>),
                        value,
                      ],
                    });
                  }
                } else {
                  setValues({
                    ...values,
                    [field.physical_name]: [value],
                  });
                }
              } else {
                setValues({
                  ...values,
                  [field.physical_name]: value,
                });
              }
            }}
            required={field.required}
          />

          {isManyToMany &&
            isArray(values[field.physical_name]) &&
            (values[field.physical_name] as Array<number>).length > 0 && (
              <div className="flex flex-col p-2 bg-gray-94 space-y-2 rounded-lg mt-2">
                {(values[field.physical_name] as Array<number>).map(
                  (relationSelectedValue) => (
                    <div
                      key={relationSelectedValue}
                      className="w-full border border-gray-84 p-2 rounded-lg flex flex-col space-y-4 bg-white"
                    >
                      <div className="flex flex-row space-x-2 justify-between items-center w-full">
                        <div className="flex flex-row space-x-2 justify-center items-center">
                          <HiArrowsRightLeft />

                          <p className="text-black text-opacity-70 text-sm font-medium">
                            {relationSelectedValue}
                          </p>
                        </div>

                        <HiXMark
                          size={16}
                          className="cursor-pointer stroke-1"
                          onClick={() => {
                            setValues({
                              ...values,
                              [field.physical_name]: (
                                values[field.physical_name] as Array<number>
                              ).filter((f) => f !== relationSelectedValue),
                            });
                          }}
                        />
                      </div>
                    </div>
                  )
                )}
              </div>
            )}
        </div>
      );
    }

    default:
      return <div>Non supportato</div>;
  }
}

const _getSelectChoosenValue = (value: unknown) => {
  if (value === undefined || value === null) {
    return 0;
  }

  return isObject(value) ? (value as { id: number }).id : (value as number);
};
