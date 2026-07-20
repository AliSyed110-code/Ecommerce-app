import { cn } from "../../lib/cn";
import type { Product } from "../../types/ui";

const styles: Record<NonNullable<Product["badge"]>, string> = {
  New: "bg-emerald-500",
  Sale: "bg-rose-500",
  Hot: "bg-orange-500",
  Limited: "bg-primary-600",
};

export default function Badge({
  label,
  className,
}: {
  label: NonNullable<Product["badge"]>;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-sm",
        styles[label],
        className,
      )}
    >
      {label}
    </span>
  );
}
