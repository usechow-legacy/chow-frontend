import type { FC, HTMLAttributes } from "react";
import React, { useState } from "react";
import type { Icon } from "iconsax-react";
import { Add } from "iconsax-react";
import { isEmpty, isEqual, isNull } from "lodash";

export interface Props extends HTMLAttributes<HTMLInputElement> {
  type: "text" | "email" | "password";
  size?: "small" | "medium" | "large";
  defaultValue?: string;
  icon?: Icon;
  label?: string;
  name?: string;
  error?: string;
}

export const Input: FC<Props> = ({
  type,
  size = "medium",
  defaultValue = "",
  icon,
  label,
  name,
  error,
  ...props
}) => {
  const PassedIcon = icon ?? null;

  const [value, setValue] = useState(defaultValue);

  return (
    <div className={"flex flex-col space-y-1"}>
      {label && (
        <span className="text-xs font-medium text-neutral-400">{label}</span>
      )}
      <div
        className={`flex flex-row items-center  rounded-md bg-neutral-100 ${
          isEqual(size, "small") && "py-2"
        } ${isEqual(size, "medium") && "py-3"}`}
      >
        {!isNull(PassedIcon) && (
          <div>
            <PassedIcon
              variant="Linear"
              className="ml-4 mr-3 text-black"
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
              className="ml-3 mr-4 text-black rotate-45"
              size={16}
            />
          </button>
        )}
      </div>
      {error && <span className="text-sm text-red-500">{error}</span>}
    </div>
  );
};
