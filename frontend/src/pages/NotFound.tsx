import { Link } from "react-router";
import { FaArrowRight, FaHouse } from "react-icons/fa6";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[70vh] max-w-lg place-items-center px-4 text-center">
      <div>
        <p className="bg-brand bg-clip-text text-7xl font-semibold text-transparent sm:text-8xl">
          404
        </p>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Page not found
        </h1>
        <p className="mt-2 text-slate-500">
          The page you're looking for doesn't exist or has moved.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-[var(--shadow-glow)] transition-all hover:brightness-110"
          >
            <FaHouse className="h-4 w-4" /> Go Home
          </Link>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-bold text-slate-800 transition-colors hover:border-primary-600 hover:text-primary-600 dark:border-slate-700 dark:text-slate-100"
          >
            Browse Shop <FaArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
