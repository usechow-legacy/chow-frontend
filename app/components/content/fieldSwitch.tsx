import { type Dispatch, type SetStateAction } from "react";
import { FieldTypes } from "~/data/fields.data";
import type { FieldType } from "~/interfaces/fields/field.type";
import Input from "../core/input";
import SelectWithFetcher from "./selectWithFetcher";
import { useParams, useSearchParams } from "@remix-run/react";
import type { MediaType } from "~/interfaces/media.type";
import { isObject } from "lodash";
import useWysiwygState from "~/store/wyiwyg.store";
import { Label } from "../core/label";
import useContentStore from "~/store/content.store";
import useMediaStore from "~/store/media.store";
import { filesize } from "filesize";
import { HiXMark } from "react-icons/hi2";

type Props = {
  url: string;
  field: FieldType;
  values: { [key: string]: unknown };
  setValues: Dispatch<SetStateAction<{ [key: string]: unknown }>>;
  relation?: { id: number; physical_name: string };
  source?: "models" | "pages";
  error?: string;
};

export default function FieldSwitch({
  url,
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

  const { richTextEditorDialogState } = useContentStore((state) => state);
  const { selectMediaDialogState } = useMediaStore((state) => state);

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
      const value = values[field.physical_name] as Array<MediaType>;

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
            value={!value ? "" : value[0].id}
          />
          {selectMediaDialogState.medias.map((file) => (
            <div
              key={file.name}
              className="w-full border border-gray-84 p-4 rounded-lg flex flex-col space-y-4 mb-4"
            >
              <div className="flex flex-row space-x-2 justify-between w-full">
                <div>
                  <p className="text-black text-opacity-70 text-sm font-medium">
                    {file.name}
                  </p>

                  <p className="text-xs text-black text-opacity-70">
                    {filesize(1294830)}
                  </p>
                </div>

                <HiXMark
                  size={16}
                  className="cursor-pointer stroke-1"
                  onClick={() => {
                    selectMediaDialogState.setMedias(
                      selectMediaDialogState.medias?.filter(
                        (f) => f.id !== file.id
                      )
                    );
                  }}
                />
              </div>
            </div>
          ))}

          <button
            type="button"
            className="w-full px-8 py-2 text-sm font-semibold text-black uppercase rounded-lg outline-none bg-gray-94 text-opacity-70 hover:bg-gray-84"
            onClick={() => {
              selectMediaDialogState.setIsOpen(true);
            }}
          >
            Seleziona un file
          </button>

          {/* <FileInput
            label={field.logical_name}
            name={field.physical_name}
            url={url}
            value={!value ? undefined : value[0]}
            setValue={(value) => {
              setValues({
                ...values,
                [field.physical_name]: value ? [value] : undefined,
              });
            }}
            required={field.required}
            error={error}
          /> */}
        </div>
      );

    case FieldTypes.RELATION: {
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
              setValues({ ...values, [field.physical_name]: value });
            }}
            required={field.required}
          />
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
