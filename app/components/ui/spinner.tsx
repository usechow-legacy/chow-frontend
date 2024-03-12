type Props = {
  variant?: "primary" | "secondary" | "error";
};

export default function Spinner({ variant = "primary" }: Props) {
  return (
    <div
      className={`w-4 h-4 border-b-2 rounded-full animate-spin ${variant === "primary" && "border-white dark:border-zinc-900"}
              ${variant === "secondary" && "border-black"}
              ${variant === "error" && "border-error"}`}
    />
  );
}
