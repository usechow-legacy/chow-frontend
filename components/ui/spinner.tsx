export default function Spinner() {
  return (
    <div
      className="animate-spin inline-block size-4 border-[2px] border-current border-t-transparent text-white rounded-full dark:text-zinc-900"
      role="status"
      aria-label="loading"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
}
