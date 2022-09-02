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
      onClick={onClick}
      className={`px-6 py-3 font-medium text-white bg-black rounded-sm select-none
				${loading ? "cursor-not-allowed bg-gray-40" : "cursor-pointer"}
			`}
    >
      {getChildren(children, loading)}
    </button>
  );
}

const getChildren = (children: ReactNode, loading: boolean) => {
  if (loading) {
    return (
      <div className="relative">
        <div className="absolute flex items-center justify-center w-full h-full">
          <div className="w-4 h-4 border-b-2 border-white rounded-full animate-spin" />
        </div>
        <div className="invisible">{children}</div>
      </div>
    );
  }

  return children;
};
