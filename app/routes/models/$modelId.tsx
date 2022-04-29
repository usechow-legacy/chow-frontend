import { useParams } from "@remix-run/react";

export default function Model() {
  const { modelId } = useParams();

  return (
    <div className="flex items-center justify-center grow">Model {modelId}</div>
  );
}
