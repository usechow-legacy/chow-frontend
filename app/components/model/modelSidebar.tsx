import { useState } from "react";
import { NavLink } from "@remix-run/react";
// import { Plus } from "react-feather";
import CreateModelModal from "./createModelModal";
import type { ModelType } from "~/interfaces/models/model";

type Props = {
  models: ModelType[];
};

export default function ModelSidebar({ models }: Props) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <div className="w-64 px-8 py-6 bg-white border-r border-gray-100">
      <div className="flex flex-row items-center justify-between">
        <h4 className="font-medium">Models</h4>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-1 text-black transition-all border rounded-md hover:bg-black hover:text-white hover:border-white active:scale-90"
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
