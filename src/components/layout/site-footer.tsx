import { SITE_NAME } from "@/lib/constants";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {year} {SITE_NAME}. All rights reserved.
        </p>
        <p className="text-slate-400">Setup phase — verification features coming soon.</p>
      </div>
    </footer>
  );
}
