import { useState } from "react";
import { NavLink } from "@remix-run/react";
// import { Plus } from "react-feather";
import type { IModel } from "~/interfaces/models";
import CreateModelModal from "./createModelModal";

type Props = {
  models: IModel[];
};

export default function ModelSidebar({ models }: Props) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="w-64 border-r border-gray-100 py-6 px-8 bg-white">
      <div className="flex flex-row items-center justify-between">
        <h4 className="font-medium">Models</h4>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-black border p-1 rounded-md 
              transition-all hover:bg-black hover:text-white hover:border-white
              active:scale-90"
        >
          {/* <Plus size={16} /> */}
          <CreateModelModal isOpen={isOpen} setIsOpen={setIsOpen} />
        </button>
      </div>
      <div className="h-8" />
      <div>
        {models.map((model) => (
          <NavLink key={model.id} to={`/models/${model.physicName}`}>
            {model.logicName}
          </NavLink>
        ))}
      </div>
    </div>
  );
}
