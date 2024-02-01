import type { HTMLAttributes, ReactNode } from "react";
import type { IconType } from "react-icons";
import InputMessage from "~/components/ui/inputMessage";
import { Label } from "./label";
import Help from "./help";

export interface Props extends HTMLAttributes<HTMLInputElement> {
  type: "text" | "email" | "password" | "number";
  defaultValue?: string;
  label?: string;
  name?: string;
  error?: string;
  action?: ReactNode;
  disabled?: boolean;
  icon?: IconType;
  value: string;
  info?: string | undefined;
  setValue: (value: string) => void;
  required?: boolean;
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
  info,
  required = false,
  ...props
}: Props) {
  return (
    <div>
      {label && (
        <Label>
          <div className="flex flex-row justify-center">
            {label}
            {required && <span className="text-error ml-0.5">*</span>}
            <Help text={info} />
          </div>
        </Label>
      )}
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
          step={type === "number" ? "any" : undefined}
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
