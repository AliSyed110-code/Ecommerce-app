import { createContext } from "react";
import type { Product } from "../types/ui";

export type QuickViewContextValue = {
  open: (product: Product) => void;
};

export const QuickViewContext = createContext<QuickViewContextValue | undefined>(
  undefined,
);
