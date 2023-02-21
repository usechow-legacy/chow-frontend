import type { HTMLAttributes, ReactNode } from "react";

export interface Props extends HTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "error";
  type?: "button" | "submit" | "reset";
  loading?: boolean;
  disabled?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  type = "submit",
  loading = false,
  disabled = false,
  ...props
}: Props) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      className={`outline-none w-full text-sm px-8 py-2 rounded-sm border whitespace-nowrap border-black select-none
      ${
        variant === "primary" &&
        "bg-black text-white hover:bg-opacity-90 transition"
      }
      ${
        variant === "secondary" &&
        "transition-colors bg-white text-black hover:bg-opacity-50 hover:bg-gray-94"
      }
      ${
        variant === "error" &&
        "transition-colors bg-white text-error hover:bg-error hover:text-white active:bg-opacity-50 active:border-opacity-50 border-error"
      }
      ${disabled || loading ? "cursor-not-allowed" : "hover:bg-neutral-800"}`}
    >
      {getChildren(children, loading, variant)}
    </button>
  );
}

const getChildren = (
  children: ReactNode,
  loading: boolean,
  variant: "primary" | "secondary" | "error"
) => {
  if (loading) {
    return (
      <div className="relative">
        <div className="absolute flex items-center justify-center w-full h-full">
          <div className="w-4 h-4 border-b-2 border-white rounded-full animate-spin" />
        </div>
        <div className="invisible">
          <p className="text-sm">{children}</p>
        </div>
      </div>
    );
  }

  return <p>{children}</p>;
};
