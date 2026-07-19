import { RotateCcw } from "lucide-react";
import Link from "next/link";

const links = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "About" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-zinc-950/70 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="group flex items-center gap-2.5"
          aria-label="Rewind home"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-violet-500 text-white shadow-lg shadow-violet-500/25 transition-transform duration-200 group-hover:rotate-[-12deg]">
            <RotateCcw
              className="size-4"
              strokeWidth={2.5}
              aria-hidden="true"
            />
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-white">
            Rewind
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-5">
          <div className="hidden items-center gap-5 sm:flex">
            {links.map(({ href, label, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                className="text-sm text-zinc-400 transition-colors hover:text-white"
              >
                {label}
              </a>
            ))}
          </div>
          <a
            href="#import"
            className="inline-flex h-9 items-center justify-center rounded-lg bg-white px-3.5 text-sm font-medium text-zinc-950 transition-transform duration-200 hover:scale-[1.03] hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            Analyze
          </a>
        </div>
      </nav>
    </header>
  );
}
