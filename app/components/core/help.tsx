import { useState } from "react";
import { usePopper } from "react-popper";

type Props = {
  text?: string | undefined;
};

export default function Help({ text }: Props) {
  const [referenceElement, setReferenceElement] =
    useState<HTMLDivElement | null>(null);
  const [popperElement, setPopperElement] = useState<HTMLDivElement | null>(
    null
  );
  const [isActive, setIsActive] = useState(false);

  const { styles, attributes } = usePopper(referenceElement, popperElement, {
    placement: "right",
  });

  const showTooltip = () => {
    setIsActive(true);
  };

  const hideTooltip = () => {
    setIsActive(false);
  };

  if (!text) return null;

  return (
    <div>
      <div
        ref={setReferenceElement}
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        className="cursor-pointer flex items-center justify-center w-4 h-4 bg-gray-84 rounded-md ml-2 font-normal"
      >
        ?
      </div>
      <div
        ref={setPopperElement}
        style={styles.popper}
        {...attributes.popper}
        className={`absolute z-10 p-2 rounded-md shadow-md bg-white font-normal text-sm w-64 transition-opacity ease-in ${
          isActive ? "opacity-100" : "opacity-0"
        }`}
      >
        {text}
      </div>
    </div>
  );
}
