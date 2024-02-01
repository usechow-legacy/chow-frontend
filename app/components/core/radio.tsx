import Help from "./help";
import { Label } from "./label";

type Props = {
  name: string;
  label?: string;
  info?: string;
  options: Array<{ id: number; label: string }>;
  value: number;
  setValue: (value: number) => void;
  disabled?: boolean;
  required?: boolean;
};

export default function Radio({
  name,
  label,
  info,
  options,
  value,
  setValue,
  disabled = false,
  required = false,
}: Props) {
  return (
    <div>
      {label && (
        <Label>
          <div className="flex flex-row justify-center">
            {label}
            {required && <span className="text-error ml-0.5">*</span>}
            <Help text={info} />
          </div>
        </Label>
      )}

      <div className="flex flex-row w-full space-x-4">
        {options.map((option) => (
          <div
            key={option.id}
            className={`relative flex flex-row items-center justify-center w-full py-2 border rounded-lg 
            ${disabled ? "bg-gray-94 border-gray-84" : "border-gray-94"} ${
              value === option.id && "border-primary bg-primary bg-opacity-10"
            }`}
            onChange={() => setValue(option.id)}
          >
            <input
              type="radio"
              id={option.id.toString()}
              name={`_${name}`}
              value={option.id}
              disabled={disabled}
              className={`absolute top-0 bottom-0 w-full p-0 m-0 ml-0 opacity-0 ${
                disabled ? "cursor-not-allowed" : "cursor-pointer"
              }`}
            />
            <input type="hidden" name={name} value={value} />
            <label className="text-sm">{option.label}</label>
          </div>
        ))}
      </div>
    </div>
  );
}
