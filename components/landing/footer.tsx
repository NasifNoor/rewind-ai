import { RotateCcw } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.07] px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-semibold text-white"
        >
          <RotateCcw className="size-4 text-violet-300" aria-hidden="true" />{" "}
          Rewind
        </Link>
        <div className="flex items-center gap-5 text-sm text-zinc-500">
          {/* <a className="transition-colors hover:text-zinc-200" href="https://github.com" target="_blank" rel="noreferrer">GitHub</a> */}
          <a className="transition-colors hover:text-zinc-200" href="#privacy">
            Privacy
          </a>
          <a className="transition-colors hover:text-zinc-200" href="#terms">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
