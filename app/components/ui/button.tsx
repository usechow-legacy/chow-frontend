import type { HTMLAttributes, ReactNode } from "react";
import ButtonLoader from "./buttonLoader";

export interface Props extends HTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary";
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
      className={`w-full px-8 py-2 text-white bg-black rounded-md border border-black transition select-none ${
        disabled || loading ? "cursor-not-allowed" : "hover:bg-neutral-800"
      }`}
    >
      <ButtonLoader loading={loading}>{children}</ButtonLoader>
    </button>
  );
}
