import type { HTMLAttributes, ReactNode } from "react";

export interface Props extends HTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  type?: "submit" | "button" | "reset";
  loading?: boolean;
}

export default function PrimaryButton({
  children,
  type = "button",
  loading = false,
  onClick,
  ...props
}: Props) {
  return (
    <button
      type={type}
      disabled={loading}
      className={`px-6 py-3 font-medium text-white bg-black rounded-sm select-none
				${loading ? "cursor-not-allowed bg-gray-40" : "cursor-pointer"}
			`}
    >
      {children}
    </button>
  );
}
