"use client";

import { createField } from "@/actions/fields.actions";
import { Form } from "@/components/ui/form";
import FieldFormContextProvider from "@/contexts/field-form.context";
import { createFieldSchema } from "@/schemas/field.schemas";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";

type Props = {
  children: React.ReactNode;
};

export default function CreateFieldForm({ children }: Props) {
  const {
    form,
    handleSubmitWithAction,
    action: { isExecuting },
  } = useHookFormAction(createField.bind(null, "", "", 0), valibotResolver(createFieldSchema), {
    formProps: {
      mode: "onSubmit",
      defaultValues: {
        logicalName: "",
        physicalName: "",
        description: "",
      },
    },
    actionProps: {
      onSuccess: (data) => {
        console.log({ status: "success", data });
      },
      onError: (data) => {
        console.log({ status: "error", data });
      },
    },
  });

  return (
    <FieldFormContextProvider
      value={{
        form,
        isExecuting,
      }}
    >
      <Form {...form}>
        <form onSubmit={handleSubmitWithAction}>{children}</form>
      </Form>
    </FieldFormContextProvider>
  );
}
