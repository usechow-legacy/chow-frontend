type Props = {
  number: number;
  title: string;
  active: boolean;
};

export default function StepHeader({ number, title, active }: Props) {
  return (
    <div className="flex flex-row items-center space-x-4">
      <div
        className={`text-sm flex items-center justify-center w-8 h-8 rounded-full ${
          active ? "text-black bg-primary" : "bg-gray-94 text-gray-84"
        }`}
      >
        {number}
      </div>
      <p className={`text-sm ${!active && "text-gray-84"}`}>{title}</p>
    </div>
  );
}
