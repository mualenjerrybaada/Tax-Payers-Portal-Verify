import type { VerificationStatus } from "@/lib/verify/types";

export interface StatusConfig {
  label: string;
  textClass: string;
  iconBgClass: string;
  iconStrokeClass: string;
}

/**
 * Visual configuration per verification status.
 * Used by StatusBanner to render VALID, INVALID, EXPIRED, and REVOKED states.
 */
export const STATUS_CONFIG: Record<VerificationStatus, StatusConfig> = {
  valid: {
    label: "VALID DOCUMENT",
    textClass: "text-[#2d9f4e]",
    iconBgClass: "text-[#2d9f4e]",
    iconStrokeClass: "stroke-[#2d9f4e]",
  },
  invalid: {
    label: "INVALID DOCUMENT",
    textClass: "text-red-600",
    iconBgClass: "text-red-600",
    iconStrokeClass: "stroke-red-600",
  },
  expired: {
    label: "EXPIRED DOCUMENT",
    textClass: "text-amber-600",
    iconBgClass: "text-amber-600",
    iconStrokeClass: "stroke-amber-600",
  },
  revoked: {
    label: "REVOKED DOCUMENT",
    textClass: "text-orange-600",
    iconBgClass: "text-orange-600",
    iconStrokeClass: "stroke-orange-600",
  },
};
