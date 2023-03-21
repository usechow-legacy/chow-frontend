import type { FC, HTMLAttributes, ReactNode } from "react";
import { useState } from "react";
import type { IconType } from "react-icons";
import { isNull } from "lodash";
import { Label } from "./label";
import InputMessage from "~/components/ui/inputMessage";

export interface Props extends HTMLAttributes<HTMLInputElement> {
  type: "text" | "email" | "password";
  defaultValue?: string;
  label?: string;
  name?: string;
  error?: string;
  action?: ReactNode;
  disabled?: boolean;
  icon?: IconType;
  value: string;
  setValue: (value: string) => void;
}

export default function Input({
  type,
  defaultValue = "",
  label,
  name,
  error,
  icon,
  action,
  disabled,
  placeholder,
  onChange,
  value,
  setValue,
  ...props
}: Props) {
  return (
    <div>
      {label && <Label>{label}</Label>}
      <div className="h-1" />
      <div
        className={`flex flex-row items-center px-4 py-3 border border-gray-84 rounded-lg ${
          disabled && "bg-gray-94"
        }`}
      >
        {buildIcon(icon)}
        <input
          {...props}
          disabled={disabled}
          type={type}
          name={name}
          placeholder={placeholder}
          value={value ?? ""}
          onChange={(e) => setValue(e.target.value)}
          className={`w-full outline-none bg-transparent placeholder:text-gray-40 text-sm ${
            disabled && "text-gray"
          }`}
        />
        <div className="text-gray">{action}</div>
      </div>

      <InputMessage error={error} type="error" />
    </div>
  );
}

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
