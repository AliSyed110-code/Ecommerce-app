import { useContext } from "react";
import { AuthModalContext } from "../context/auth-modal-context";

export function useAuthModal() {
  const ctx = useContext(AuthModalContext);
  if (!ctx) {
    throw new Error("useAuthModal must be used within an AuthModalProvider");
  }
  return ctx;
}
