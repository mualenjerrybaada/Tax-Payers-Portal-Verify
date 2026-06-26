import Link from "next/link";
import type { VerificationIssuer } from "@/lib/verify/types";

interface VerificationHeaderProps {
  issuer: VerificationIssuer;
  onClose?: () => void;
}

function GraLogoPlaceholder() {
  return (
    <div
      className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gray-200 bg-white"
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none">
        <circle cx="20" cy="20" r="18" fill="#f5c518" stroke="#1a6b2e" strokeWidth="1.5" />
        <circle cx="20" cy="20" r="12" fill="#1a6b2e" opacity="0.85" />
        <path
          d="M20 10L22.5 17.5H30.5L24 22L26.5 29.5L20 24.5L13.5 29.5L16 22L9.5 17.5H17.5L20 10Z"
          fill="#f5c518"
        />
      </svg>
    </div>
  );
}

/**
 * Top verification header with issuer branding and close action.
 * `onClose` will navigate away once routing is wired; defaults to home link.
 */
export function VerificationHeader({ issuer, onClose }: VerificationHeaderProps) {
  return (
    <header className="flex items-center justify-between border-b border-gray-200 px-4 py-3.5 sm:px-5">
      <div className="flex min-w-0 items-center gap-3">
        <GraLogoPlaceholder />
        <div className="min-w-0 leading-tight">
          <p className="truncate text-[15px] font-bold tracking-wide text-gray-800">
            <span className="font-extrabold">{issuer.shortName}</span>{" "}
            <span className="font-semibold uppercase">{issuer.productLabel}</span>
          </p>
        </div>
      </div>

      {/* Close — wire to router.back() or modal dismiss in Phase 2 */}
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close verification"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
        >
          <CloseIcon />
        </button>
      ) : (
        <Link
          href="/"
          aria-label="Close verification"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
        >
          <CloseIcon />
        </Link>
      )}
    </header>
  );
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M6 6L18 18M18 6L6 18" />
    </svg>
  );
}
