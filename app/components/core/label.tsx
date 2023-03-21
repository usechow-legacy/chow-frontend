import type { FC, ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export const Label: FC<Props> = ({ children, ...props }) => {
  return (
    <span className="text-xs font-medium text-black" {...props}>
      {children}
    </span>
  );
};
