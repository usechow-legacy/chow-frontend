import { Form, useNavigate } from "@remix-run/react";
import { IoArrowBack, IoImageOutline } from "react-icons/io5";
import Stepper from "~/components/projects/create/stepper";
import PrimaryButton from "~/components/ui/primaryButton";
import { routes } from "~/constants";

export default function CreateProject() {
  const navigate = useNavigate();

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

        <Form className="flex flex-col w-full space-y-4" method="post">
          <input
            type="text"
            name="projectName"
            id="projectName"
            className="w-full text-3xl font-semibold text-black outline-none placeholder:text-gray-84"
            placeholder="Inserisci il nome del tuo progetto"
          />
          <div className="relative flex flex-row items-center justify-center w-full h-64 border-2 border-dashed rounded-sm border-gray-84">
            <div className="flex flex-row items-center space-x-2">
              <IoImageOutline className="w-8 h-8 stroke-gray-84" />
              <h2 className="text-lg font-medium text-gray-84">
                Carica il tuo logo
              </h2>
            </div>
            <input
              type="file"
              name="logo"
              id="logo"
              className="absolute top-0 bottom-0 w-full p-0 m-0 ml-0 opacity-0 cursor-pointer"
            />
          </div>

          <PrimaryButton
            type="submit"
            onClick={() => navigate(routes.projects.new.plans)}
          >
            Avanti
          </PrimaryButton>

          <div />
          <a
            href={routes.projects.index}
            className="flex flex-row items-center justify-center space-x-2 text-sm transition-colors text-gray-40 hover:text-black"
          >
            <IoArrowBack />
            <p>Torna indietro</p>
          </a>
        </Form>
      </div>
    </div>
  );
}
