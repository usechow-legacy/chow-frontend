import type { HTMLAttributes, ReactNode } from "react";
import type { IconType } from "react-icons";
import { Label } from "./label";
import InputMessage from "~/components/ui/inputMessage";
import { IoClose, IoImageOutline } from "react-icons/io5";

export interface Props extends HTMLAttributes<HTMLInputElement> {
  defaultValue?: string;
  label?: string;
  name?: string;
  error?: string;
  action?: ReactNode;
  disabled?: boolean;
  icon?: IconType;
  file?: File;
}

export default function FileUpload({
  defaultValue = "",
  label,
  name,
  error,
  icon,
  action,
  disabled,
  placeholder,
  onChange,
  file,
  ...props
}: Props) {
  return (
    <div>
      {label && <Label>{label}</Label>}
      <div className="h-1" />
      <div className="relative flex flex-row items-center justify-center w-full h-32 border-2 border-dashed rounded-sm border-gray-84">
        <div className="flex flex-row items-center space-x-2">
          {file ? (
            <div className="flex flex-col items-center justify-center text-gray-40">
              <p className="text-sm">{file.name}</p>
            </div>
          ) : (
            <IoImageOutline className="w-8 h-8 stroke-gray-84" />
          )}
        </div>
        <input
          {...props}
          type="file"
          name="logo"
          id="logo"
          className="absolute top-0 bottom-0 w-full p-0 m-0 ml-0 opacity-0 cursor-pointer"
          onChange={onChange}
        />
      </div>

      <InputMessage error={error} type="error" />
    </div>
  );
}
