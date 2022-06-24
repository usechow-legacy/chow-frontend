import type { FC, HTMLAttributes } from "react";
import React, { useState } from "react";
import type { Icon } from "iconsax-react";
import { Add } from "iconsax-react";
import { isEmpty, isNull } from "lodash";

export interface Props extends HTMLAttributes<HTMLInputElement> {
  type: "text" | "email" | "password";
  defaultValue?: string;
  icon?: Icon;
  label?: string;
  name?: string;
  error?: string;
}

export const Input: FC<Props> = ({
  type,
  defaultValue = "",
  icon,
  label,
  name,
  error,
  ...props
}: Props) => {
  const PassedIcon = icon ?? null;

  const [value, setValue] = useState(defaultValue);

  return (
    <div className={"flex flex-col space-y-1"}>
      {label && (
        <span className="text-xs font-medium text-neutral-400">{label}</span>
      )}
      <div className="flex flex-row items-center py-3 rounded-md bg-neutral-100">
        {!isNull(PassedIcon) && (
          <div>
            <PassedIcon
              variant="Linear"
              className="mr-3 ml-4 text-black"
              size={16}
            />
          </div>
        )}
        <input
          {...props}
          value={value ?? ""}
          onChange={(e) => setValue(e.target.value)}
          type={type}
          name={name}
          className={`w-full text-base md:text-sm bg-transparent outline-none placeholder:text-neutral-400 ${
            isNull(PassedIcon) && "px-4"
          }`}
        />
        {!isEmpty(value) && (
          <button type="button" onClick={() => setValue("")}>
            <Add
              variant="Linear"
              className="mr-4 ml-3 text-black rotate-45"
              size={16}
            />
          </button>
        )}
      </div>
      {error && <span className="text-sm text-red-500">{error}</span>}
    </div>
  );
};
