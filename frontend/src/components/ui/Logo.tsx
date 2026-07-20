import logo from "../../assets/velora-logo.png";
import { cn } from "../../lib/cn";

/**
 * Velora brand logo. Renders the full-colour lockup on light surfaces and a
 * white silhouette on dark surfaces (the wordmark is dark navy, so it would be
 * illegible on a dark background otherwise).
 */
export default function Logo({
  className,
  invertOnDark = true,
}: {
  className?: string;
  invertOnDark?: boolean;
}) {
  return (
    <img
      src={logo}
      alt="Velora — Shop Beyond Expectations"
      className={cn(
        "w-auto select-none object-contain",
        invertOnDark && "dark:[filter:brightness(0)_invert(1)]",
        className,
      )}
    />
  );
}
