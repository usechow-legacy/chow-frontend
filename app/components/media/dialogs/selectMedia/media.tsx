type Props = {
  id: number;
  name: string;
  createdAt: string;
};

export default function Media({ id, name, createdAt }: Props) {
  return (
    <div className="flex flex-col space-y-2">
      <div className="w-48 rounded-lg aspect-video bg-gray-94" />
      <div className="flex flex-col space-y-1">
        <p className="text-sm">{name}</p>
        <p className="text-xs font-medium text-gray-40">{createdAt}</p>
      </div>
    </div>
  );
}
