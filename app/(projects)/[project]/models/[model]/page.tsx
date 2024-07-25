export default function Page({ params }: { params: { model: string } }) {
  return <div>{params.model}</div>;
}
