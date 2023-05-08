import { create } from "zustand";
import type { MediaType } from "~/interfaces/media.type";

type MediaState = {
  files: Array<MediaType>;
  addFiles: (files: Array<MediaType>) => void;
};

const useMediaState = create<MediaState>((set) => ({
  files: [],
  addFiles: (files) => set({ files }),
}));

export default useMediaState;
