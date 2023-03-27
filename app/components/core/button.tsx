import type { HTMLAttributes, ReactNode } from "react";
import type Actions from "~/constants/actions.constants";

export interface Props extends HTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "error";
  type?: "button" | "submit" | "reset";
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  name?: string;
  value?: Actions;
}

export default function Button({
  children,
  variant = "primary",
  type = "submit",
  loading = false,
  disabled = false,
  className = "",
  name,
  value,
  ...props
}: Props) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      name={name}
      value={value}
      className={`${className} rounded-lg outline-none text-sm px-8 py-2 border whitespace-nowrap border-black select-none
      ${
        variant === "primary" &&
        "bg-black text-white hover:bg-opacity-90 transition"
      }
      ${
        variant === "secondary" &&
        "transition-colors bg-white text-black hover:bg-opacity-50 border-gray-84 hover:bg-gray-84"
      }
      ${
        variant === "error" &&
        "transition-colors bg-white text-error hover:bg-error hover:bg-opacity-5 active:bg-opacity-10 border-error"
      }
      ${disabled || loading ? "cursor-not-allowed" : "hover:bg-neutral-800"}`}
    >
      <div className="relative">
        {loading && (
          <div
            className={
              "absolute flex items-center justify-center w-full h-full"
            }
          >
            <div
              className={`w-4 h-4 border-b-2 rounded-full animate-spin ${
                variant === "primary" && "border-white"
              }
              ${variant === "secondary" && "border-black"}
              ${variant === "error" && "border-error"}`}
            />
          </div>
        )}
        <div className={`${loading && "invisible"}`}>
          <p className="text-sm">{children}</p>
        </div>
      </div>
    </button>
  );
}
