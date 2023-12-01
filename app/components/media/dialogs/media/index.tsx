import { useFetcher, useNavigate, useSubmit } from "@remix-run/react";
import { useEffect, useState } from "react";
import { HiOutlinePhoto } from "react-icons/hi2";
import Button from "~/components/core/button";
import Dialog from "~/components/core/dialog";
import Input from "~/components/core/input";
import TextArea from "~/components/core/textarea";
import InputMessage from "~/components/ui/inputMessage";
import Actions from "~/constants/actions.constants";
import type { ServiceResponse } from "~/interfaces/core.type";

type Props = {
  url: string;
  action: Actions;
};

export default function AddMediaDialog({ url, action }: Props) {
  const submit = useSubmit();
  const fetcher = useFetcher<ServiceResponse<{ [key: string]: string }>>();
  const navigate = useNavigate();
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);
  const [uploadedFile, setUploadedFile] = useState<File | undefined>(undefined);
  const [values, setValues] = useState<{
    file: string;
    name: string;
    path: string;
    description: string;
  }>({
    file: "",
    name: "",
    path: "",
    description: "",
  });

  const [errors, setErrors] = useState({
    file: "",
    name: "",
    description: "",
  });

  const [formState, setFormState] = useState({
    [Actions.ADD_MEDIA]: {
      isLoading: false,
    },
    [Actions.DELETE_MEDIA]: {
      isLoading: false,
    },
  });

  useEffect(() => {
    if (uploadedFile) {
      setValues((currentState) => ({
        ...currentState,
        name: uploadedFile.name,
        path: uploadedFile.name,
        file: URL.createObjectURL(uploadedFile),
      }));
    }
  }, [uploadedFile]);

  useEffect(() => {
    if (fetcher.data) {
      if (fetcher.data.success) {
        navigate(url);
      } else {
        setErrors((currentState) => ({
          ...currentState,
          ...fetcher.data?.data,
        }));
      }
    }

    if (fetcher.state === "submitting") {
      setFormState((currentState) => ({
        ...currentState,
        [fetcher.formData?.get("action") as string]: {
          isLoading: true,
        },
      }));
    } else {
      setFormState((currentState) => ({
        ...currentState,
        [Actions.ADD_MEDIA]: {
          isLoading: false,
        },
        [Actions.DELETE_MEDIA]: {
          isLoading: false,
        },
      }));
    }
  }, [fetcher, navigate, url]);

  return (
    <Dialog title="I tuoi files">
      <fetcher.Form
        method="post"
        encType="multipart/form-data"
        className="space-y-6"
      >
        <input type="hidden" name="action" value={action} />

        <div>
          <div className="relative flex flex-col items-center justify-center w-full mt-4 border rounded-lg aspect-video border-gray-84">
            <img
              src={values.file}
              alt="Uploaded file"
              className={
                values.file
                  ? "w-528 visible aspect-video object-contain"
                  : "hidden"
              }
            />
            <div className={values.file && "hidden"}>
              <input
                name="file"
                id="file"
                type="file"
                className="absolute inset-0 opacity-0 cursor-pointer"
                onChange={(e) => {
                  setUploadedFile(e.target.files?.[0]);
                }}
              />
              <HiOutlinePhoto className="text-gray-40" size={32} />
            </div>
          </div>
          <InputMessage error={errors.file} type="error" />
        </div>

        <div className="flex flex-row space-x-4">
          <div className="w-64">
            <Input
              name="name"
              type="text"
              label="Nome"
              placeholder="Nome"
              value={values.name}
              setValue={(value) => setValues({ ...values, name: value })}
              error={errors.name}
            />
          </div>

          <div className="w-64">
            <Input
              name="path"
              type="text"
              label="Identificatore"
              placeholder="@titolo"
              disabled
              value={values.path}
              setValue={(value) => setValues({ ...values, path: value })}
            />
          </div>
        </div>

        <TextArea
          name="description"
          label="Descrizione"
          placeholder="Descrizione del file"
          value={values.description}
          setValue={(value) => setValues({ ...values, description: value })}
          error={errors.description}
        />

        <div className="flex flex-row justify-end space-x-4">
          <Button variant="secondary" type="button">
            Elimina
          </Button>

          <Button
            type="submit"
            loading={formState[Actions.ADD_MEDIA].isLoading}
            onClick={(event) => {
              submit(event.currentTarget);
              navigate(-1);
            }}
          >
            Carica file
          </Button>
        </div>
      </fetcher.Form>
    </Dialog>
  );
}
