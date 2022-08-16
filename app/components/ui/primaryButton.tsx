import type { HTMLAttributes, ReactNode } from "react";

export interface Props extends HTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export default function PrimaryButton({ children, onClick, ...props }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-6 py-3 font-medium text-white bg-black rounded-sm select-none"
    >
      {children}
    </button>
  );
}
