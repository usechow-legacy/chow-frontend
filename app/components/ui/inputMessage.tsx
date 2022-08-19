import type { FC } from "react";

type Props = {
  error: String | undefined;
};

const InputError: FC<Props> = ({ error }) => {
  if (!error) {
    return null;
  }

  return <span className="text-sm text-error">{error}</span>;
};

export default InputError;
