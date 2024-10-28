import { updateFieldAction } from "@/actions/fields.actions";
import { Form } from "@/components/ui/form";
import FieldFormContextProvider from "@/contexts/field-form.context";
import { Field } from "@/lib/entities/field.entity";
import EntityTypes from "@/lib/types/entity-types";
import { updateFieldSchema } from "@/schemas/field.schemas";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";

type Props = {
  children: React.ReactNode;
  entityType: EntityTypes;
  field: Field;
};

export default function UpdateFieldForm({ children, entityType, field }: Props) {
  const {
    form,
    handleSubmitWithAction,
    action: { isExecuting },
  } = useHookFormAction(updateFieldAction.bind(null, "", "", ""), valibotResolver(updateFieldSchema), {
    formProps: {
      mode: "onSubmit",
      defaultValues: {
        logicalName: field.logicalName,
        physicalName: field.physicalName,
        description: field.description,
        required: field.required,
        multipleValues: field.multipleValues,
      },
    },
    actionProps: {
      onSuccess: (data) => {
        console.log({ message: "SUCCESS", data });
      },
      onError: (data) => {
        console.log({ message: "ERROR", data });
      },
    },
  });

  return (
    <FieldFormContextProvider value={{ form, isExecuting, isUpdate: true }}>
      <Form {...form}>
        <form onSubmit={handleSubmitWithAction}>{children}</form>
      </Form>
    </FieldFormContextProvider>
  );
}
