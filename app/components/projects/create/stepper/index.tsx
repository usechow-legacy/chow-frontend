import StepHeader from "./stepHeader";

type Props = {
  steps: Array<{
    number: number;
    title: string;
    active: boolean;
  }>;
};

export default function Stepper({ steps }: Props) {
  return (
    <div className="flex flex-row space-x-16">
      {steps.map(({ number, title, active }) => (
        <StepHeader
          key={number}
          number={number}
          title={title}
          active={active}
        />
      ))}
    </div>
  );
}
