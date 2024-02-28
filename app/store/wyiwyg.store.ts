import { create } from 'zustand';

type WysiwygStore = {
  text: { [id: string]: { [field: string]: string | undefined } };
  setText: (id: string, field: string, value: string | undefined) => void;
};

const useWysiwygState = create<WysiwygStore>(
  (set): WysiwygStore => ({
    text: {},
    setText: (id: string, field: string, value: string | undefined) =>
      set((state: WysiwygStore) => ({
        text: { ...state.text, [id]: { [field]: value } },
      })),
  }),
);

export default useWysiwygState;
