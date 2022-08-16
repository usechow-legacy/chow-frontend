import type { FC } from "react";

type Props = { size?: string };

const allSizes: { [key: string]: string } = {
  xs: "h-4 w-4",
  sm: "h-6 w-6",
  md: "h-8 w-8",
  lg: "h-12 w-12",
  xl: "h-16 w-16",
  "2xl": "h-24 w-24",
};

const Logo: FC<Props> = ({ size = "md" }) => {
  return <img src="/logo.png" alt="Chow logo" className={allSizes[size]} />;
};

export default Logo;
