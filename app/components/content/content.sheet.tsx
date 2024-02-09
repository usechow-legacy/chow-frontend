import { useFetcher } from "@remix-run/react";
import { useEffect, useState } from "react";
import type { ModelType } from "~/interfaces/models/model.type";
import Button from "../core/button";
import Actions from "~/constants/actions.constants";
import type { FieldType } from "~/interfaces/fields/field.type";
import FieldSwitch from "./fieldSwitch";
import { SideSheet } from "../core/side-sheet";
import useContentStore from "~/store/content.store";
import { type ServiceResponse } from "~/interfaces/core.type";
import InputMessage from "../ui/inputMessage";

type Props = {
  model: ModelType;
  children?: React.ReactNode;
};

export default function AddContentSheet({ model, children }: Props) {
  const { contentSheetState } = useContentStore((state) => state);
  const fetcher = useFetcher();

  const [values, setValues] = useState(
    getValues(contentSheetState.action, model.fields, contentSheetState.row)
  );

  useEffect(() => {
    if (contentSheetState.action === Actions.EDIT_CONTENT) {
      setValues(contentSheetState.row as { [key: string]: unknown });
    }
  }, [contentSheetState.action, contentSheetState.row]);

  const [errors, setErrors] = useState<{ [key: string]: string } | undefined>();
  const [formState, setFormState] = useState<{
    [key: string]: {
      isLoading: boolean;
    };
  }>({});

  useEffect(() => {
    if (fetcher.state === "idle") {
      const response = fetcher.data! as ServiceResponse<
        | {
            [key: string]: string;
          }
        | undefined
      >;

      if (response) {
        if (response.success) {
          contentSheetState.setIsOpenAndAction(false, undefined);
          handleClose();
        } else {
          setErrors(response.data);
        }
      }
    }

    if (fetcher.state === "submitting" || fetcher.state === "loading") {
      setFormState((currentState) => ({
        ...currentState,
        [fetcher.formData?.get("action") as string]: {
          isLoading: true,
        },
      }));
    } else {
      setFormState({
        [Actions.ADD_CONTENT]: {
          isLoading: false,
        },
        [Actions.EDIT_CONTENT]: {
          isLoading: false,
        },
        [Actions.DELETE_CONTENT]: {
          isLoading: false,
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetcher]);

  const handleClose = () => {
    setValues({});
    setErrors(undefined);
  };

  return (
    <SideSheet
      sheetState={contentSheetState}
      title="Aggiungi un elemento"
      onClose={handleClose}
    >
      <fetcher.Form
        method="POST"
        className="flex flex-col justify-between flex-1 h-full"
      >
        <input type="hidden" name="action" value={contentSheetState.action} />

        {contentSheetState.row && (
          <input
            type="hidden"
            name="id"
            value={contentSheetState.row.id as string}
          />
        )}

        <div className="grid grid-cols-2 gap-x-4 gap-y-4 w-528">
          {model?.fields?.map((field) => (
            <FieldSwitch
              key={field.id}
              field={field}
              values={values}
              setValues={setValues}
              relation={field.relation}
              error={errors?.[field.physical_name]}
            />
          ))}

          <div className="col-span-2">
            <InputMessage type="error" error={errors?.generic} />
          </div>
        </div>

        <div className="flex flex-row space-x-4">
          <Button className="w-full" variant="secondary">
            Annulla
          </Button>
          <Button
            className="w-full"
            type="submit"
            loading={
              contentSheetState.action &&
              formState[contentSheetState.action]?.isLoading
            }
          >
            Salva
          </Button>
        </div>
      </fetcher.Form>

      {children}
    </SideSheet>
  );
}

const getValues = (
  action: Actions.ADD_CONTENT | Actions.EDIT_CONTENT | undefined,
  fields: Array<FieldType> | undefined,
  row: { [key: string]: unknown } | undefined
) => {
  if (action !== Actions.EDIT_CONTENT) return {};
  if (!fields || !row) return {};

  let values: { [key: string]: unknown } = {};
  fields.forEach(
    (field) =>
      (values[field.physical_name] =
        action === Actions.EDIT_CONTENT && !!row
          ? row[field.physical_name]
          : "")
  );

  return values;
};
