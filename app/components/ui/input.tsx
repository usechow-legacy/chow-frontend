import type { FC, HTMLAttributes } from "react";
import React, { useState } from "react";
import type { IconType } from "react-icons";
import { IoAdd } from "react-icons/io5";
import { isEmpty, isEqual, isNull } from "lodash";

export interface Props extends HTMLAttributes<HTMLInputElement> {
  type: "text" | "email" | "password";
  defaultValue?: string;
  label?: string;
  name?: string;
  error?: string;
  icon?: IconType;
}

export const Input: FC<Props> = ({
  type,
  defaultValue = "",
  label,
  name,
  error,
  icon,
  ...props
}) => {
  const [value, setValue] = useState(defaultValue);
  return (
    <div className={"flex flex-col space-y-2"}>
      {buildLabel(label)}
      <div className="flex flex-row items-center px-4 py-3 rounded-sm bg-gray-94">
        {buildIcon(icon)}
        <input
          {...props}
          value={value ?? ""}
          onChange={(e) => setValue(e.target.value)}
          type={type}
          name={name}
          className={`w-full outline-none bg-transparent placeholder:text-gray-40 ${
            isNull(icon) && "px-4"
          }`}
        />
      </div>
      {buildError(error)}
    </div>
  );
};

const buildLabel = (label?: string) => {
  if (!label) {
    return null;
  }

  return <span className="text-xs font-semibold text-gray-40">{label}</span>;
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

const buildError = (error?: string) => {
  if (!error) {
    return null;
  }

  return <span className="text-sm text-error">{error}</span>;
};
