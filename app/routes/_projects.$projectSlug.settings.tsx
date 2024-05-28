import { ActionFunction, json, LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { Heading } from "~/components/typography";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Separator } from "~/components/ui/separator";
import { ProjectType } from "~/interfaces/projects.type";
import { getProjectByPhysicalName } from "~/services/projects.service";
import { createApiKey, deleteApiKey, getApiKeys, updateApiKey } from "~/services/settings.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";
import { ApiKey } from "~/lib/entities/api-key.entity";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "~/components/ui/form";

type Loader = {
  project: ProjectType;
  keys: Array<ApiKey>;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const project = await getProjectByPhysicalName(accessToken, params.projectSlug!);
  const keys = await getApiKeys({ token: accessToken, project: project.physicalName });

  return json<Loader>({
    project,
    keys: keys.data,
  });
};

export const action: ActionFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const body = await request.json();

  switch (body.action) {
    case Actions.ADD_API_KEY: {
      return createApiKey({
        token: accessToken,
        project: params.projectSlug!,
        name: body.name,
        description: body.description,
      });
    }

    case Actions.EDIT_API_KEY: {
      return updateApiKey({
        token: accessToken,
        project: params.projectSlug!,
        apiKeyId: body.id,
        name: body.name,
        description: body.description,
      });
    }

    case Actions.DELETE_API_KEY: {
      return deleteApiKey({
        token: accessToken,
        project: params.projectSlug!,
        key: body.id,
      });
    }

    default:
      throw new Error("Invalid action");
  }
};

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { DataTable } from "~/components/settings/project/api-key/data-table";
import { columns } from "~/components/settings/project/api-key/columns";
import Actions from "~/constants/actions.constants";

const formSchema = z.object({
  logicalName: z.string().min(2).max(50),
  physicalName: z.string().min(2).max(50),
});

export default function Settings() {
  const loader = useLoaderData<Loader>();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      logicalName: loader.project.logicalName,
      physicalName: loader.project.physicalName,
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(loader);
    console.log(values);
  }

  return (
    <div className="flex flex-col items-center w-full h-full py-4">
      <div className="max-w-xl space-y-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <Heading>Project Settings</Heading>
            <div className="flex w-full rounded-md cursor-pointer aspect-video bg-muted">
              <img src={loader.project.logo.path} alt={loader.project.logicalName} className="object-contain" />
            </div>

            <div className="flex flex-row space-x-2">
              <FormField
                control={form.control}
                name="logicalName"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel>Username</FormLabel>
                    <FormControl>
                      <Input placeholder="shadcn" {...field} />
                    </FormControl>
                    <FormDescription>This is your public display name.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="physicalName"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel>Identifier</FormLabel>
                    <FormControl>
                      <Input placeholder="Identifier" disabled {...field} />
                    </FormControl>
                    <FormDescription>The project identifier cannot be updated.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button type="submit" size="sm">
              Save
            </Button>
          </form>
        </Form>

        <Separator />

        <div className="space-y-4">
          <Heading>API Keys</Heading>
          <DataTable columns={columns} data={loader.keys as unknown as Array<ApiKey>} />
        </div>
      </div>
    </div>
  );
}
