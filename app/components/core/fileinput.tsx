import { HTMLAttributes, ReactNode, useState } from "react";
import type { IconType } from "react-icons";
import { Label } from "./label";
import InputMessage from "~/components/ui/inputMessage";
import { HiOutlinePhoto } from "react-icons/hi2";
import { useNavigate, useSearchParams } from "@remix-run/react";
import Actions from "~/constants/actions.constants";

export interface Props extends HTMLAttributes<HTMLInputElement> {
  url: string;
  defaultValue?: string;
  label?: string;
  name?: string;
  error?: string;
  value?: File;
}

export default function FileInput({
  url,
  defaultValue = "",
  label,
  name,
  error,
  onChange,
  value,
  ...props
}: Props) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [file, setFile] = useState<File | undefined>(value);

  return (
    <div>
      {label && <Label>{label}</Label>}
      <div>
        <div
          onClick={() => {
            searchParams.append(Actions.SELECT_MEDIA, "true");
            navigate(`?${searchParams.toString()}`);
          }}
          className="relative flex flex-col items-center justify-center w-full border rounded-lg aspect-video border-gray-84"
        >
          <img
            src={file && URL.createObjectURL(file)}
            alt="Uploaded file"
            className={file ? "w-auto visible" : "hidden"}
          />
          <HiOutlinePhoto className="text-gray-40" size={32} />
        </div>
        <InputMessage error={error} type="error" />
      </div>
    </div>
  );
}
