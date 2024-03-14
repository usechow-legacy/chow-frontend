import { useEffect, useState } from "react";
import { useFetcher } from "@remix-run/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ReloadIcon } from "@radix-ui/react-icons";
import { useForm } from "react-hook-form";
import useProjectState from "~/store/project.store";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "../ui/input";
import slugify from "slugify";
import { generateRandomSmallHash } from "~/utils";
import Spinner from "../core/spinner";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import Actions from "~/constants/actions.constants";
import { AddProjectSchemaType, addProjectSchema } from "~/schemas/project.schema";

export default function AddProjectDialog() {
  const projects = useFetcher();
  const { projectDialogState } = useProjectState((state) => state);
  const [loading, setLoading] = useState(true);

  const form = useForm<AddProjectSchemaType>({
    resolver: zodResolver(addProjectSchema),
    defaultValues: {
      logicalName: "",
      physicalName: "",
      logo: undefined,
    },
  });

  function onSubmit(values: AddProjectSchemaType) {
    const body = new FormData();
    body.append("logical_name", values.logicalName);
    body.append("physical_name", values.physicalName);
    body.append("logo", values.logo.item(0) as File);
    body.append("action", Actions.ADD_PROJECT);

    projects.submit(body, {
      method: "POST",
      encType: "multipart/form-data",
    });
  }

  const logicalName = form.watch("logicalName");
  const logoRef = form.register("logo");

  useEffect(() => {
    if (logicalName) {
      form.setValue("physicalName", slugify(logicalName.toLowerCase(), "_"));
    }
  }, [logicalName]);

  useEffect(() => {
    const response = projects.data as { success: boolean; data: { [key: string]: string } };

    if (response?.data) {
      if (response.success) {
        projectDialogState.setIsOpen(false);
        form.reset();
      } else {
        Object.keys(response.data).forEach((key) => {
          form.setError(key as "logicalName" | "physicalName" | "logo" | "root", {
            message: response.data[key],
          });
        });
      }
    }

    setLoading(projects.state === "submitting" || projects.state === "loading");
  }, [projects]);

  return (
    <Dialog
      open={projectDialogState.isOpen}
      onOpenChange={(isOpen) => {
        projectDialogState.setIsOpen(isOpen);
        form.reset();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Crea un progetto</DialogTitle>
          <DialogDescription>Inserisci le informazioni per inserire un progetto</DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="logicalName"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Nome</FormLabel>
                  <FormControl>
                    <Input placeholder="ACME Project" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="physicalName"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Identificatore</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input className="pr-9" placeholder="acme_project" disabled {...field} />

                      <ReloadIcon
                        className="absolute right-0 top-0 m-2.5 h-4 w-4 text-muted-foreground cursor-pointer"
                        onClick={() => {
                          if (logicalName === "") return;
                          form.setValue(
                            "physicalName",
                            slugify(`${logicalName.toLowerCase()}_${generateRandomSmallHash()}`, "_"),
                          );
                        }}
                      />
                    </div>
                  </FormControl>
                  <FormDescription>Identificatore del progetto, viene generato in automatico</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="logo"
              render={() => (
                <FormItem>
                  <FormLabel>Logo</FormLabel>
                  <FormControl>
                    <Input type="file" {...logoRef} />
                  </FormControl>
                  <FormMessage>{form.formState.errors.root?.message}</FormMessage>
                </FormItem>
              )}
            />

            <DialogFooter className="mt-4">
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  projectDialogState.setIsOpen(false);
                  form.reset();
                }}
              >
                Annulla
              </Button>

              <Button type="submit">{loading ? <Spinner variant="primary" /> : "Crea"}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
