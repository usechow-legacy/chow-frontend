import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  loading: boolean;
};

export default function ButtonLoader({ children, loading }: Props) {
  if (!loading) {
    return <>{children}</>;
  }

  return (
    <div className="relative">
      <div className="flex absolute justify-center items-center w-full h-full">
        <div className="w-4 h-4 rounded-full border-b-2 border-white animate-spin" />
      </div>
      <div className="invisible">{children}</div>
    </div>
  );
}
