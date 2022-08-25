import type { FC } from "react";

type Props = {
  children?: React.ReactNode;
  error?: String | undefined;
  type: "error" | "info";
};

const InputMessage: FC<Props> = ({ children, error, type }) => {
  if (!children && !error) {
    return null;
  }

  return (
    <span
      className={`text-sm ${type === "error" && "text-error"} ${
        type === "info" && "text-success"
      }`}
    >
      {children ?? error}
    </span>
  );
};

export default InputMessage;
