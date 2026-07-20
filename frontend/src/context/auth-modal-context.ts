import { createContext } from "react";
import type { AuthMode } from "../components/auth/AuthForm";

export type AuthModalContextValue = {
  open: (mode?: AuthMode) => void;
};

export const AuthModalContext = createContext<AuthModalContextValue | undefined>(
  undefined,
);
