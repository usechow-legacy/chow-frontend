import { zodResolver } from "@hookform/resolvers/zod";
import { ActionFunction, json, LoaderFunction } from "@remix-run/node";
import { useFetcher, useLoaderData } from "@remix-run/react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { columns } from "~/components/settings/project/api-key/columns";
import { DataTable } from "~/components/settings/project/api-key/data-table";
import { Heading } from "~/components/typography";
import { Button } from "~/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { Separator } from "~/components/ui/separator";
import Spinner from "~/components/ui/spinner";
import Actions from "~/constants/actions.constants";
import { ServiceResponse } from "~/interfaces/core.type";
import { ProjectType } from "~/interfaces/projects.type";
import { ApiKey } from "~/lib/entities/api-key.entity";
import { getProjectByPhysicalName, updateLogo, updateProject } from "~/services/projects.service";
import { createApiKey, deleteApiKey, getApiKeys, updateApiKey } from "~/services/settings.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";

type Loader = {
  project: ProjectType;
  keys: Array<ApiKey>;
  token: string;
};

export const loader: LoaderFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const project = await getProjectByPhysicalName(accessToken, params.projectSlug!);
  const keys = await getApiKeys({ token: accessToken, project: project.physicalName });

  return json<Loader>({
    project,
    keys: keys.data,
    token: accessToken,
  });
};

export const action: ActionFunction = async ({ request, params }) => {
  const { accessToken } = await getAccessTokenAndPayload(request);
  const body = await request.json();

  switch (body.action) {
    case Actions.UPDATE_PROJECT: {
      return updateProject(accessToken, params.projectSlug!, body.logicalName);
    }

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

const formSchema = z.object({
  logo: z.any(),
  logicalName: z.string().min(3).max(50),
  physicalName: z.string().min(3).max(50),
});

export default function Settings() {
  const loader = useLoaderData<Loader>();
  const [logoLoading, setLogoLoading] = useState(false);
  const projectFetcher = useFetcher();
  const logoFetcher = useFetcher();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      logo: {},
      logicalName: loader.project.logicalName,
      physicalName: loader.project.physicalName,
    },
  });

  // 2. Define a submit handler.
  function onSubmit(values: z.infer<typeof formSchema>) {
    projectFetcher.submit(
      {
        action: Actions.UPDATE_PROJECT,
        logicalName: values.logicalName,
      },
      {
        method: "POST",
        encType: "application/json",
      },
    );
  }

  function onLogoChange(event: React.ChangeEvent<HTMLInputElement>) {
    const newLogo = event.target.files?.item(0);

    if (newLogo) {
      form.clearErrors("logo");
      const body = new FormData();
      body.append("logo", newLogo);

      logoFetcher.submit(body, {
        method: "POST",
        encType: "multipart/form-data",
        action: `/api/${loader.project.physicalName}/logo`,
      });
    }
  }

  useEffect(() => {
    if (logoFetcher && logoFetcher.data && logoFetcher.state === "idle") {
      const response = logoFetcher.data as ServiceResponse<{ [key: string]: string }>;

      if (!response.success) {
        Object.keys(response.data).forEach((key) => {
          form.setError(key as "logo" | "root", {
            message: response.data[key],
          });
        });
      }
    }

    setLogoLoading(logoFetcher.state === "submitting" || logoFetcher.state === "loading");
  }, [logoFetcher]);

  useEffect(() => {
    console.log(form);
  }, [form]);

  useEffect(() => {
    if (projectFetcher && projectFetcher.data && projectFetcher.state === "idle") {
      const response = projectFetcher.data as ServiceResponse<{ [key: string]: string }>;

      if (!response.success) {
        Object.keys(response.data).forEach((key) => {
          form.setError(key as "logicalName" | "root", {
            message: response.data[key],
          });
        });
      }
    }
  }, [projectFetcher]);

  return (
    <div className="flex flex-col items-center w-full h-full py-4">
      <div className="w-[576px] space-y-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <Heading>Project Settings</Heading>

            <div className="space-y-2">
              <div
                className={`relative flex w-full rounded-md cursor-pointer aspect-video bg-muted justify-center ${logoLoading && "opacity-50"}`}
              >
                <img src={loader.project.logo.path} alt={loader.project.logicalName} className="object-contain" />
                <input
                  type="file"
                  name="logo"
                  id="logo"
                  className={`absolute inset-0 opacity-0 ${logoLoading ? "cursor-wait" : "cursor-pointer"}`}
                  onChange={onLogoChange}
                  disabled={logoLoading}
                />

                {logoLoading && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Spinner variant="secondary" />
                  </div>
                )}
              </div>

              {form.formState.errors.logo && (
                <FormMessage>{form.formState.errors.logo.message?.toString()}</FormMessage>
              )}
            </div>

            <div className="flex flex-row space-x-2">
              <FormField
                control={form.control}
                name="logicalName"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="shadcn" {...field} />
                    </FormControl>
                    <FormDescription>Project public display name.</FormDescription>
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
                    <FormDescription>Project identifier cannot be updated.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex items-center justify-end w-full">
              <Button type="submit" size="sm">
                {projectFetcher.state === "submitting" || projectFetcher.state === "loading" ? <Spinner /> : "Save"}
              </Button>
            </div>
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
