import { cn } from "@/lib/utils";
import { cva } from "class-variance-authority";

export default function Spinner({ variant = "default" }: { variant?: "default" | "secondary" }) {
  const spinnerVariants = cva(
    "animate-spin inline-block size-4 border-[2px] border-current border-t-transparent rounded-full",
    {
      variants: {
        variant: {
          default: "text-white dark:text-zinc-900",
          secondary: "text-black dark:text-white",
        },
      },
      defaultVariants: {
        variant: "default",
      },
    }
  );

  return (
    <div className={cn(spinnerVariants({ variant }))} role="status" aria-label="loading">
      <span className="sr-only">Loading...</span>
    </div>
  );
}
