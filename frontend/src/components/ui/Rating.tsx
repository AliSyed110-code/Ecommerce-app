import { FaStar, FaStarHalfStroke, FaRegStar } from "react-icons/fa6";
import { cn } from "../../lib/cn";

type RatingProps = {
  value: number;
  reviews?: number;
  size?: "sm" | "md";
  className?: string;
};

export default function Rating({
  value,
  reviews,
  size = "sm",
  className,
}: RatingProps) {
  const starSize = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";
  const stars = Array.from({ length: 5 }, (_, i) => {
    const position = i + 1;
    if (value >= position) return "full" as const;
    if (value >= position - 0.5) return "half" as const;
    return "empty" as const;
  });

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div
        className="flex items-center gap-0.5 text-amber-400"
        role="img"
        aria-label={`Rated ${value} out of 5`}
      >
        {stars.map((kind, i) =>
          kind === "full" ? (
            <FaStar key={i} className={starSize} />
          ) : kind === "half" ? (
            <FaStarHalfStroke key={i} className={starSize} />
          ) : (
            <FaRegStar key={i} className={cn(starSize, "text-slate-300 dark:text-slate-600")} />
          ),
        )}
      </div>
      {typeof reviews === "number" && (
        <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
          ({reviews.toLocaleString()})
        </span>
      )}
    </div>
  );
}
