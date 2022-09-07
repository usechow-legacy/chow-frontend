import Stepper from "~/components/projects/create/stepper";

export default function CreateProject() {
  return (
    <div className="flex justify-center w-full">
      <Stepper
        steps={[
          { number: 1, title: "Informazioni", active: true },
          { number: 2, title: "Scegli il piano", active: false },
          { number: 3, title: "Checkout", active: false },
        ]}
      />
    </div>
  );
}
