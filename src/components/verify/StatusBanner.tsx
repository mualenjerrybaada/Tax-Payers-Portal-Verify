import type { ComponentType } from "react";
import type { VerificationStatus } from "@/lib/verify/types";
import { STATUS_CONFIG } from "./status-config";

interface StatusBannerProps {
  status: VerificationStatus;
  /** Override the default status label when API returns custom copy */
  label?: string;
}

function ValidIcon({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`h-11 w-11 shrink-0 ${className}`}
    >
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M14 24.5L21 31.5L34 17"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InvalidIcon({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`h-11 w-11 shrink-0 ${className}`}
    >
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M17 17L31 31M31 17L17 31"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ExpiredIcon({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`h-11 w-11 shrink-0 ${className}`}
    >
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M24 14V25L30 28"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RevokedIcon({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`h-11 w-11 shrink-0 ${className}`}
    >
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2.5" />
      <path
        d="M16 24H32"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

const STATUS_ICONS: Record<
  VerificationStatus,
  ComponentType<{ className: string }>
> = {
  valid: ValidIcon,
  invalid: InvalidIcon,
  expired: ExpiredIcon,
  revoked: RevokedIcon,
};

/**
 * Prominent status banner shown below the verification header.
 * Pass `status` from API response; optional `label` for server-driven copy.
 */
export function StatusBanner({ status, label }: StatusBannerProps) {
  const config = STATUS_CONFIG[status];
  const Icon = STATUS_ICONS[status];
  const displayLabel = label ?? config.label;

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex items-center justify-between px-5 py-5 sm:px-6"
    >
      <p
        className={`text-[22px] font-bold uppercase tracking-wide sm:text-2xl ${config.textClass}`}
      >
        {displayLabel}
      </p>
      <Icon className={config.iconBgClass} />
    </div>
  );
}
