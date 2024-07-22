import { createHotContext } from "/build/_shared/chunk-3GCJGP6J.js";
import { create } from "/build/_shared/chunk-WBSKMFFV.js";

// app/store/pages.store.ts
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/store/pages.store.ts",
  );
  import.meta.hot.lastModified = "1709158991133.1187";
}
const usePagesState = create((set) => ({
  currentPage: void 0,
  setCurrentPage: (page) => set({ currentPage: page }),
  pages: [],
  setPages: (pages) => set({ pages }),
}));
const pages_store_default = usePagesState;

export { pages_store_default };
//# sourceMappingURL=/build/_shared/chunk-35OGGMIG.js.map
