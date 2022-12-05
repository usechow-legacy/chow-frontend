type Props = {
  label: string;
  active?: boolean;
};

export default function SectionModel({ label, active = false }: Props) {
  return (
    <div
      className={`px-4 w-64 py-2 rounded transition-all cursor-pointer ${
        active ? "bg-gray-94" : "hover:bg-gray-94 hover:bg-opacity-50"
      }`}
    >
      <p className="text-sm">{label}</p>
    </div>
  );
}
