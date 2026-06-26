import type { VerificationStatus } from "./types";

export interface StatusStyle {
  color: string;
  label: string;
}

export const STATUS_STYLES: Record<VerificationStatus, StatusStyle> = {
  valid: {
    color: "#39ad49",
    label: "VALID DOCUMENT",
  },
  invalid: {
    color: "#d32f2f",
    label: "INVALID DOCUMENT",
  },
  expired: {
    color: "#e6a817",
    label: "EXPIRED DOCUMENT",
  },
  revoked: {
    color: "#8b3a3a",
    label: "REVOKED DOCUMENT",
  },
};
