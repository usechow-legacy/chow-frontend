import { useFetcher, useNavigate } from "@remix-run/react";
import { useEffect, useState } from "react";
import { HiArrowPath, HiOutlinePhoto } from "react-icons/hi2";
import slugify from "slugify";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import Input from "~/components/core/input";
import InputMessage from "~/components/ui/inputMessage";
import Actions from "~/constants/actions.constants";
import Errors from "~/constants/errors.constants";
import { generateRandomSmallHash } from "~/utils";

type Props = {
  url: string;
};

export default function AddProjectDialog({ url }: Props) {
  const navigate = useNavigate();
  const projects = useFetcher();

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
    setValues((currentState) => ({
      ...currentState,
      physical_name: slugify(currentState.logical_name.toLowerCase(), "_"),
    }));

    setErrors((currentState) => ({ ...currentState, name: undefined }));
  }, [values.logical_name]);

  useEffect(() => {
    setErrors((currentState) => ({ ...currentState, logo: undefined }));
  }, [values.logo]);

  function closeModal() {
    navigate(url);
  }

  const [uploadedFile, setUploadedFile] = useState<File | undefined>(undefined);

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
    const response = projects.data as any;
    if (response?.data) {
      if (!response.success) {
        if (response.error === Errors.VALIDATION) {
          setErrors({
            name: response.data?.errors?.logicalName,
            logo: response.data?.errors?.logo,
          });
        } else {
          setErrors({
            name: undefined,
            logo: "Si è verificato un errore durante la creazione del progetto. Riprova più tardi.",
          });
        }
      }
    }
  }, [projects]);

  return (
    <Dialog title="Crea un progetto">
      <projects.Form
        method="POST"
        className="space-y-6"
        encType="multipart/form-data"
      >
        <input type="hidden" name="action" value={Actions.ADD_PROJECT} />

        <div className="space-y-4">
          <div className="space-y-1">
            <div className="flex flex-row space-x-4">
              <div className="w-64">
                <Input
                  name="logical_name"
                  type="text"
                  label="Nome"
                  placeholder="ACME project"
                  value={values.logical_name}
                  setValue={(value) =>
                    setValues({ ...values, logical_name: value })
                  }
                />
              </div>

              <div className="w-64">
                <Input
                  name="physical_name_generator"
                  type="text"
                  label="Identificatore"
                  placeholder="@acme-project"
                  disabled
                  value={values.physical_name}
                  // info="L'identificatore viene generato automaticamente a partire dal nome del progetto. Non può essere modificato in futuro."
                  setValue={(value) =>
                    setValues({ ...values, physical_name: value })
                  }
                  action={
                    <HiArrowPath
                      size={14}
                      className="cursor-pointer text-black"
                      onClick={() => {
                        if (values.logical_name === "") return;
                        setValues({
                          ...values,
                          physical_name: slugify(
                            `${values.logical_name.toLowerCase()}_${generateRandomSmallHash()}`,
                            "_"
                          ),
                        });
                      }}
                    />
                  }
                />

                <input
                  type="hidden"
                  name="physical_name"
                  value={values.physical_name}
                />
              </div>
            </div>

            {errors.name && (
              <div>
                <InputMessage error={errors.name} type="error" />
              </div>
            )}
          </div>

          <div className="space-y-1">
            <div className="relative flex flex-col items-center justify-center w-full mt-4 border rounded-lg aspect-video border-gray-84">
              <img
                src={values.logo.file}
                alt="Uploaded file"
                className={
                  values.logo.file
                    ? "w-528 visible aspect-video object-contain"
                    : "hidden"
                }
              />
              <div className={values.logo.file && "hidden"}>
                <input
                  name="file"
                  id="file"
                  type="file"
                  // value={uploadedFile}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={(e) => {
                    setUploadedFile(e.target.files?.[0]);
                  }}
                />
                <HiOutlinePhoto className="text-gray-40" size={32} />
              </div>
            </div>

            {errors.logo && (
              <div>
                <InputMessage error={errors.logo} type="error" />
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-row justify-end space-x-4">
          <div>
            <Button type="button" variant="secondary" onClick={closeModal}>
              Annulla
            </Button>
          </div>
          <div>
            <Button type="submit">Crea</Button>
          </div>
        </div>
      </projects.Form>
    </Dialog>
  );
}
