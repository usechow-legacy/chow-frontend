import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  loading: boolean;
};

export default function ButtonLoader({ children, loading }: Props) {
  if (!loading) {
    return <p className="text-sm">{children}</p>;
  }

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
