import { create } from "zustand";
import type { Page } from "~/interfaces/pages";

type PagesStore = {
  currentPage: Page | undefined;
  setCurrentPage: (page: Page) => void;
  pages: Array<string>;
  setPages: (pages: Array<string>) => void;
};

const usePagesState = create<PagesStore>((set) => ({
  currentPage: undefined,
  setCurrentPage: (page) => set({ currentPage: page }),
  pages: [],
  setPages: (pages) => set({ pages }),
}));

export default usePagesState;
