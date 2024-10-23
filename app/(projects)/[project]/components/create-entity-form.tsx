"use client";

import { createEntityAction } from "@/actions/entities.actions";
import { Form } from "@/components/ui/form";
import EntityFormContextProvider from "@/contexts/entity-form.context";
import { createEntitySchema } from "@/schemas/entity.schema";
import { valibotResolver } from "@hookform/resolvers/valibot";
import { useHookFormAction } from "@next-safe-action/adapter-react-hook-form/hooks";

type Props = { children: React.ReactNode; project: string; type: string };

export default function CreateEntityForm({ children, project, type }: Props) {
  const { form, handleSubmitWithAction } = useHookFormAction(
    createEntityAction.bind(null, project, type),
    valibotResolver(createEntitySchema),
    {
      formProps: {
        mode: "onSubmit",
        defaultValues: {
          logicalName: "",
          physicalName: "",
          description: undefined,
          section: undefined,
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
    },
  );

  return (
    <EntityFormContextProvider value={{ form, pending: false }}>
      <Form {...form}>
        <form onSubmit={handleSubmitWithAction}>{children}</form>
      </Form>
    </EntityFormContextProvider>
  );
}
