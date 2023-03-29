import EditorChipButton from "./chipButton";

export default function EditorChip() {
  return (
    <div className="flex flex-row w-full p-1 space-x-1 rounded bg-gray-94">
      <EditorChipButton text="Modelli" active={true} />
      <EditorChipButton text="Pagine" active={false} />
    </div>
  );
}
