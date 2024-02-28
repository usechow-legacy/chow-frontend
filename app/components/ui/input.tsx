import type { FC, HTMLAttributes } from "react";
import { useState } from "react";
import type { IconType } from "react-icons";
import _ from "lodash";
import InputMessage from "./inputMessage";

export interface Props extends HTMLAttributes<HTMLInputElement> {
  type: "text" | "email" | "password";
  defaultValue?: string;
  label?: string;
  name?: string;
  error?: string;
  icon?: IconType;
  placeholder?: string;
}

export const Input: FC<Props> = ({ type, defaultValue = "", label, name, error, icon, placeholder = "", ...props }) => {
  const [value, setValue] = useState(defaultValue);
  return (
    <div className={"flex flex-col space-y-2"}>
      {buildLabel(label)}
      <div className="flex flex-row items-center px-4 py-3 rounded-sm bg-gray-94">
        {buildIcon(icon)}
        <input
          {...props}
          placeholder={placeholder}
          value={value ?? ""}
          onChange={(e) => setValue(e.target.value)}
          type={type}
          name={name}
          className={`w-full outline-none bg-transparent placeholder:text-gray-40 ${_.isNull(icon) && "px-4"}`}
        />
      </div>
      <InputMessage error={error} type="error" />
    </div>
  );
};

const buildLabel = (label?: string) => {
  if (!label) {
    return null;
  }

  return <span className="text-xs font-medium text-black">{label}</span>;
};

const buildIcon = (icon?: IconType) => {
  if (!icon) {
    return null;
  }

  const Icon = icon;

  return (
    <div>
      <Icon className="mr-3 text-black " size={16} />
    </div>
  );
};
