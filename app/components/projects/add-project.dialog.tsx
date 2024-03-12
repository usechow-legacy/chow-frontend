import { useEffect, useState } from "react";
import { useFetcher } from "@remix-run/react";
import useProjectState from "~/store/project.store";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Actions from "~/constants/actions.constants";
import { Input } from "../ui/input";
import { Error } from "../typography";
import { Label } from "../ui/label";
import { ReloadIcon } from "@radix-ui/react-icons";
import slugify from "slugify";
import { generateRandomSmallHash } from "~/utils";
import Spinner from "../core/spinner";

export default function AddProjectDialog() {
  const projects = useFetcher();
  const { projectDialogState } = useProjectState((state) => state);
  const [uploadedFile, setUploadedFile] = useState<File | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  const [errors, setErrors] = useState<{
    name: string | undefined;
    logo: string | undefined;
  }>({ name: undefined, logo: undefined });

  const [values, setValues] = useState<{
    logical_name: string;
    physical_name: string;
    logo: {
      name: string;
      path: string;
      file: string;
      original: File | undefined;
    };
  }>({
    logical_name: "",
    physical_name: "",
    logo: {
      name: "",
      path: "",
      file: "",
      original: undefined,
    },
  });

  useEffect(() => {
    // Generate the physical name from the logical name
    setValues((currentState) => ({
      ...currentState,
      physical_name: slugify(currentState.logical_name.toLowerCase(), "_"),
    }));

    // Reset the name error when the user types a new name
    setErrors((currentState) => ({ ...currentState, name: undefined }));
  }, [values.logical_name]);

  useEffect(() => {
    // Reset the logo error when the user selects a new file
    setErrors((currentState) => ({ ...currentState, logo: undefined }));
  }, [values.logo]);

  useEffect(() => {
    if (uploadedFile) {
      setValues((currentState) => ({
        ...currentState,
        logo: {
          name: uploadedFile.name,
          path: uploadedFile.name,
          file: URL.createObjectURL(uploadedFile),
          original: uploadedFile,
        },
      }));
    }
  }, [uploadedFile]);

  useEffect(() => {
    const response = projects.data as { success: boolean; data: { [key: string]: string } };
    if (response?.data) {
      if (response.success) {
        projectDialogState.setIsOpen(false);
        setValues({
          logical_name: "",
          physical_name: "",
          logo: {
            name: "",
            path: "",
            file: "",
            original: undefined,
          },
        });
        setErrors({
          name: undefined,
          logo: undefined,
        });
      } else {
        setErrors({ ...errors, ...response.data });
      }
    }

    setLoading(projects.state === "submitting" || projects.state === "loading");
  }, [projects]);

  return (
    <Dialog open={projectDialogState.isOpen} onOpenChange={(isOpen) => projectDialogState.setIsOpen(isOpen)}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Crea un progetto</DialogTitle>
        </DialogHeader>

        <projects.Form method="POST" encType="multipart/form-data">
          <input type="hidden" name="action" value={Actions.ADD_PROJECT} />
          <input type="hidden" name="physical_name" value={values.physical_name} />

          <div className="space-y-4">
            <div className="space-y-1">
              <div className="flex flex-row space-x-4">
                <div className="grid w-full max-w-sm items-center gap-1.5">
                  <Label htmlFor="logical_name">Nome</Label>

                  <Input
                    name="logical_name"
                    type="text"
                    placeholder="ACME project"
                    value={values.logical_name}
                    onChange={(event) => setValues({ ...values, logical_name: event.target.value })}
                  />
                </div>

                <div className="grid w-full max-w-sm items-center gap-1.5">
                  <Label htmlFor="physical_name">Identificatore</Label>

                  <div className="relative w-full">
                    <Input
                      className="pr-9"
                      name="physical_name_generator"
                      type="text"
                      placeholder="acme-project"
                      disabled
                      value={values.physical_name}
                      onChange={(event) => setValues({ ...values, physical_name: event.target.value })}
                    />

                    <ReloadIcon
                      className="absolute right-0 top-0 m-2.5 h-4 w-4 text-muted-foreground cursor-pointer"
                      onClick={() => {
                        if (values.logical_name === "") return;
                        setValues({
                          ...values,
                          physical_name: slugify(
                            `${values.logical_name.toLowerCase()}_${generateRandomSmallHash()}`,
                            "_",
                          ),
                        });
                      }}
                    />
                  </div>
                </div>
              </div>

              {errors.name && <Error>{errors.name}</Error>}
            </div>

            <div>
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="logo">Logo</Label>
                <Input
                  id="logo"
                  type="file"
                  name="file"
                  onChange={(event) => {
                    setUploadedFile(event.target.files?.[0]);
                  }}
                />
              </div>
              {errors.logo && <Error>{errors.logo}</Error>}
            </div>
          </div>

          <DialogFooter className="mt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                projectDialogState.setIsOpen(false);
                setValues({
                  logical_name: "",
                  physical_name: "",
                  logo: {
                    name: "",
                    path: "",
                    file: "",
                    original: undefined,
                  },
                });
                setErrors({
                  name: undefined,
                  logo: undefined,
                });
              }}
            >
              Annulla
            </Button>

            <Button type="submit">{loading ? <Spinner variant="primary" /> : "Crea"}</Button>
          </DialogFooter>
        </projects.Form>
      </DialogContent>
    </Dialog>
  );
}
