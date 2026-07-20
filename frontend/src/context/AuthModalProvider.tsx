import { useCallback, useMemo, useState } from "react";
import type { ReactNode } from "react";
import Modal from "../components/ui/Modal";
import AuthForm from "../components/auth/AuthForm";
import type { AuthMode } from "../components/auth/AuthForm";
import { AuthModalContext } from "./auth-modal-context";

export function AuthModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<AuthMode>("login");

  const openModal = useCallback((m: AuthMode = "login") => {
    setMode(m);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ open: openModal }), [openModal]);

  return (
    <AuthModalContext.Provider value={value}>
      {children}
      <Modal open={open} onClose={close} label="Account" className="max-w-md">
        <div className="p-6 sm:p-8">
          <AuthForm
            mode={mode}
            onModeChange={setMode}
            onAuthenticated={close}
          />
        </div>
      </Modal>
    </AuthModalContext.Provider>
  );
}
