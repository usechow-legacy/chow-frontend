import { useLoaderData, useParams } from "@remix-run/react";

export const loader = () => {
  return { model: { name: "Event" } };
};

export default function Model() {
  const params = useParams();
  const data = useLoaderData();

  return (
    <div>
      Model {params.modelId}
      <div>{data.model.name}</div>
    </div>
  );
}
