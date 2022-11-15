import { Form } from "@remix-run/react";
import { IoArrowBack, IoImageOutline } from "react-icons/io5";
import Stepper from "~/components/projects/create/stepper";
import PrimaryButton from "~/components/ui/primaryButton";
import { routes } from "~/constants";

export default function CreateProject() {
  return (
    <div className="flex flex-col items-center justify-center h-full pb-4">
      <div className="flex flex-col items-center space-y-12">
        <Stepper
          steps={[
            { number: 1, title: "Informazioni", active: true },
            { number: 2, title: "Scegli il piano", active: false },
            { number: 3, title: "Checkout", active: false },
          ]}
        />
      </div>
    </div>
  );
}
