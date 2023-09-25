import { create } from "zustand";

type WysiwygStore = {
  text: string | undefined;
  setText: (text: string | undefined) => void;
};

const useWysiwygState = create<WysiwygStore>((set) => ({
  text: undefined,
  setText: (text) => set({ text }),
}));

export default useWysiwygState;
