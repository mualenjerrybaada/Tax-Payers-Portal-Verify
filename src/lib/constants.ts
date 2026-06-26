export const SITE_NAME = "Tax Payers Portal";
export const SITE_TAGLINE = "Verify";
export const SITE_DESCRIPTION =
  "A document verification platform that lets organizations issue trusted documents with QR codes and enables the public to instantly verify authenticity.";

export const DOCUMENT_STATUSES = [
  {
    id: "valid",
    label: "Valid",
    description: "The document is authentic, active, and issued by a recognized organization.",
    color: "emerald",
  },
  {
    id: "expired",
    label: "Expired",
    description: "The document was once valid but has passed its validity period.",
    color: "amber",
  },
  {
    id: "revoked",
    label: "Revoked",
    description: "The issuing organization has explicitly withdrawn this document.",
    color: "orange",
  },
  {
    id: "invalid",
    label: "Invalid",
    description: "The document could not be verified or does not exist in the registry.",
    color: "red",
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: "Organizations issue documents",
    description:
      "Authorized organizations create official documents embedded with a unique verification QR code.",
  },
  {
    step: 2,
    title: "Recipients receive documents",
    description:
      "Taxpayers and citizens receive digital or printed documents they can present when required.",
  },
  {
    step: 3,
    title: "Anyone can verify instantly",
    description:
      "Scan the QR code or enter a verification code to confirm the document's current status.",
  },
] as const;
