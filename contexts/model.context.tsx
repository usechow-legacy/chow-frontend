"use client";

import { Media } from "@/lib/entities/media.entity";
import { Model } from "@/lib/entities/model.entity";
import { createContext, useContext } from "react";

type ModelState = {
  project: string | null;
  model: Model | null;
  models: Array<Model> | [];
  media: Array<Media> | [];
};

const defaultState: ModelState = { project: null, model: null, models: [], media: [] };

export const ModelContext = createContext<ModelState>(defaultState);

export default function ModelContextProvider({
  children,
  value = defaultState,
}: {
  children: React.ReactNode;
  value?: ModelState;
}) {
  return <ModelContext.Provider value={value}>{children}</ModelContext.Provider>;
}

export const useModelContext = () => useContext(ModelContext);
