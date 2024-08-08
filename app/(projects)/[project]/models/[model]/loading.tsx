import Spinner from "@/components/ui/spinner";

export default function Loading() {
  return (
    <div className="h-full w-full flex items-center justify-center">
      <Spinner variant="secondary" />
    </div>
  );
}
