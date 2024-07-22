import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { create } from "/build/_shared/chunk-WBSKMFFV.js";

// app/store/models.store.ts
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/store/models.store.ts",
  );
  import.meta.hot.lastModified = "1709158991132.8083";
}
const useModelsState = create((set) => ({
  models: [],
  setModels: (models) => set({ models }),
}));
const models_store_default = useModelsState;

export { models_store_default };
//# sourceMappingURL=/build/_shared/chunk-3OA7EPJI.js.map
