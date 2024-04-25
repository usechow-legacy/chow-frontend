import { json, LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { Heading } from "~/components/typography";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Separator } from "~/components/ui/separator";
import { ApiKey } from "~/interfaces/common/api-key";
import { ProjectType } from "~/interfaces/projects.type";
import { getProjectByPhysicalName } from "~/services/projects.service";
import { getApiKeys } from "~/services/settings.service";
import { getAccessTokenAndPayload } from "~/utils/session.server";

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

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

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
    <div className="flex flex-col w-full h-full px-4 pt-4 space-y-6">
      <Heading>Project Settings</Heading>

      <div className="flex flex-col space-y-8">
        <div className="flex flex-row space-x-12">
          <div className="flex flex-col w-2/3 p-4 space-y-2">
            <div className="flex w-64 rounded-md cursor-pointer aspect-video bg-muted">
              <img src={loader.project.logo.path} alt={loader.project.logicalName} className="object-contain" />
            </div>

            <div>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                  <div className="w-2/5">
                    <FormField
                      control={form.control}
                      name="logicalName"
                      render={({ field }) => (
                        <FormItem>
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
                        <FormItem>
                          <FormLabel>Identifier</FormLabel>
                          <FormControl>
                            <Input placeholder="Identifier" disabled {...field} />
                          </FormControl>
                          <FormDescription>This is the project identifier, you can&apos;t update it.</FormDescription>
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
