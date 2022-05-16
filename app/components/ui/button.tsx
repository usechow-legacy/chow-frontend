type Props = { label: string };

export default function Button({ label }: Props) {
  return (
    <div
      className="py-2 px-8 bg-black text-white rounded-lg 
            cursor-pointer transition selection:select-none active:scale-95 
          "
    >
      <span>{label}</span>
    </div>
  );
}
