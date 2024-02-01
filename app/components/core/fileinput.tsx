import { HTMLAttributes, useEffect, useState } from "react";
import { Label } from "./label";
import InputMessage from "~/components/ui/inputMessage";
import { HiOutlinePhoto } from "react-icons/hi2";
import { useNavigate, useSearchParams } from "@remix-run/react";
import Actions from "~/constants/actions.constants";
import useMediaState from "~/store/media.store";
import type { MediaType } from "~/interfaces/media.type";

export interface Props extends HTMLAttributes<HTMLInputElement> {
  url: string;
  defaultValue?: string;
  label?: string;
  name: string;
  error?: string;
  value?: MediaType;
  setValue?: (value: MediaType | undefined) => void;
  required?: boolean;
}

export default function FileInput({
  url,
  defaultValue = "",
  label,
  name,
  error,
  value,
  setValue,
  required = false,
  ...props
}: Props) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const filesFromState = useMediaState((state) => state.files);
  const [file, setFile] = useState<MediaType | undefined>();

  useEffect(() => {
    if (searchParams?.get(name)) {
      const selectedFile = filesFromState.find(
        (f) => f.id === Number.parseInt(searchParams.get(name)!)
      );

      if (selectedFile) {
        setFile(selectedFile);
        if (setValue) {
          setValue(selectedFile);
        }
      }
    }
  }, [searchParams]);

  useEffect(() => {
    if (value) {
      setFile(value);
    }
  }, []);

  return (
    <div>
      {label && (
        <Label>
          {label}
          {required && <span className="text-error ml-0.5">*</span>}
        </Label>
      )}
      <div>
        <div
          onClick={() => {
            searchParams.delete(name);
            searchParams.append(Actions.SELECT_MEDIA, name);
            navigate(`?${searchParams.toString()}`);
          }}
          className="relative flex flex-col items-center justify-center w-full overflow-hidden border rounded-lg aspect-video border-gray-84"
        >
          {file ? (
            <img
              src={file && file.url}
              alt="Uploaded file"
              className={
                file ? "w-528 visible aspect-video object-contain" : "hidden"
              }
            />
          ) : (
            <HiOutlinePhoto className="text-gray-40" size={32} />
          )}
        </div>
        <InputMessage error={error} type="error" />
      </div>
    </div>
  );
}
