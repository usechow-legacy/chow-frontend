type Props = { text: string; active?: boolean };

export default function EditorChipButton({ text, active = false }: Props) {
  return (
    <div
      className={`flex items-center justify-center px-10 w-full p-1 rounded cursor-pointer transition-all ${
        active ? "bg-white" : "hover:bg-black hover:bg-opacity-5"
      }`}
    >
      <p className={`text-sm ${active && "font-medium"}`}>{text}</p>
    </div>
  );
}
