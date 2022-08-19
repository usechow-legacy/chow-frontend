import type { FC } from "react";

type Props = {
  error: String | undefined;
  type: "error" | "info";
};

const InputMessage: FC<Props> = ({ error, type }) => {
  if (!error) {
    return null;
  }

  return (
    <span
      className={`text-sm ${type === "error" && "text-error"} ${
        type === "info" && "text-success"
      }`}
    >
      {error}
    </span>
  );
};

export default InputMessage;
