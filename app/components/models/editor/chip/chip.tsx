import EditorChipButton from "./chipButton";

type Props = {};

export default function EditorChip({}: Props) {
  return (
    <div className="flex flex-row w-full p-1 space-x-1 rounded bg-gray-94">
      <EditorChipButton text="Modelli" active={true} />
      <EditorChipButton text="Pagine" active={false} />
    </div>
  );
}
