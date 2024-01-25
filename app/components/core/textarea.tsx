import type { HTMLAttributes, ReactNode } from "react";
import type { IconType } from "react-icons";
import InputMessage from "~/components/ui/inputMessage";
import { Label } from "./label";

export interface Props extends HTMLAttributes<HTMLTextAreaElement> {
  defaultValue?: string;
  label?: string;
  name?: string;
  error?: string;
  action?: ReactNode;
  disabled?: boolean;
  icon?: IconType;
  value: string;
  setValue: (value: string) => void;
  required?: boolean;
}

export default function TextArea({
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
  required = false,
  ...props
}: Props) {
  return (
    <div>
      {label && (
        <Label>
          {label}
          {required && <span className="text-error ml-0.5">*</span>}
        </Label>
      )}
      <div
        className={`flex flex-row items-center px-4 py-3 border border-gray-84 rounded-lg ${
          disabled && "bg-gray-94"
        }`}
      >
        {buildIcon(icon)}
        <textarea
          {...props}
          disabled={disabled}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className={`w-full outline-none bg-transparent placeholder:text-gray-40 text-sm ${
            disabled && "text-gray"
          }`}
        />
        <div className="text-gray">{action}</div>
      </div>

      <div className="h-1" />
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
