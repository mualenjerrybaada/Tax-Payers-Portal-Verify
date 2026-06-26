import Link from "next/link";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold text-white">
            TP
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-slate-900">{SITE_NAME}</p>
            <p className="text-xs text-slate-500">{SITE_TAGLINE}</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 sm:flex">
          <a href="#how-it-works" className="transition-colors hover:text-slate-900">
            How it works
          </a>
          <a href="#statuses" className="transition-colors hover:text-slate-900">
            Document statuses
          </a>
        </nav>
      </div>
    </header>
  );
}
