import { createContext, useContext } from "react";
import type { Model } from "../card-lab/art";

export const CardChoice = createContext<{
	model: Model;
	choose: (model: Model) => void;
}>({ model: "hybrid", choose: () => {} });
export const useCardChoice = () => useContext(CardChoice);
