import { create } from "zustand";
import { ModelType } from "~/interfaces/models/model.type";

type ModelsStore = {
  models: Array<ModelType>;
  setModels: (models: Array<ModelType>) => void;
};

const useModelsState = create<ModelsStore>((set) => ({
  models: [],
  setModels: (models) => set({ models }),
}));

export default useModelsState;
