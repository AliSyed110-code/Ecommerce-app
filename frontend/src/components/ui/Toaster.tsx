import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaCircleCheck, FaCircleInfo, FaCircleExclamation } from "react-icons/fa6";
import type { ToastDetail, ToastTone } from "../../lib/toast";

type Toast = ToastDetail & { id: number };

const icons: Record<ToastTone, React.ComponentType<{ className?: string }>> = {
  success: FaCircleCheck,
  error: FaCircleExclamation,
  info: FaCircleInfo,
};

const accents: Record<ToastTone, string> = {
  success: "text-emerald-500",
  error: "text-rose-500",
  info: "text-primary-500",
};

export default function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const counter = useRef(0);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<ToastDetail>).detail;
      const id = ++counter.current;
      setToasts((prev) => [...prev, { ...detail, id }]);
      window.setTimeout(
        () => setToasts((prev) => prev.filter((t) => t.id !== id)),
        2800,
      );
    };
    window.addEventListener("app:toast", handler);
    return () => window.removeEventListener("app:toast", handler);
  }, []);

  return (
    <div
      className="pointer-events-none fixed bottom-5 right-5 z-[60] flex flex-col gap-2"
      aria-live="polite"
      role="status"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon = icons[toast.tone];
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="pointer-events-auto flex items-center gap-3 rounded-xl border border-slate-100 bg-white px-4 py-3 shadow-[var(--shadow-card)] dark:border-slate-800 dark:bg-slate-900"
            >
              <Icon className={`h-5 w-5 ${accents[toast.tone]}`} />
              <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                {toast.message}
              </span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
