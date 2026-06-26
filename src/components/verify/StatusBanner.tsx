import type { ComponentType } from "react";
import type { VerificationStatus } from "@/lib/verify/types";
import { STATUS_STYLES } from "@/lib/verify/status-styles";

const cardClass =
  "rounded-[10px] border border-[#dddddd] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.08)]";

interface StatusBannerProps {
  status: VerificationStatus;
  label: string;
}

function ValidIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <circle cx="22" cy="22" r="20" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M13 22.5L19 28.5L31 15.5"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InvalidIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <circle cx="22" cy="22" r="20" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M15 15L29 29M29 15L15 29"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ExpiredIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <circle cx="22" cy="22" r="20" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M22 13V23L28 26"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RevokedIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <circle cx="22" cy="22" r="20" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M14 22H30"
        stroke="currentColor"
        strokeWidth="2.8"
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

export function StatusBanner({ status, label }: StatusBannerProps) {
  const style = STATUS_STYLES[status];
  const Icon = STATUS_ICONS[status];

  return (
    <div
      className={`${cardClass} flex items-center justify-between px-4 py-[16px]`}
    >
      <p
        className="text-[20px] font-bold leading-[24px] tracking-[0.02em]"
        style={{ color: style.color }}
      >
        {label}
      </p>
      <span className="shrink-0" style={{ color: style.color }}>
        <Icon className="h-[44px] w-[44px]" />
      </span>
    </div>
  );
}
