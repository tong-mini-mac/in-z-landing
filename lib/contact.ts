export type ContactChannel = "customer-service" | "support";

const DIRECT_CONTACT_EMAIL = "l.vittaya@live.com";

export const CONTACT_CHANNELS: Record<
  ContactChannel,
  { label: string; to: string; subject: string }
> = {
  "customer-service": {
    label: "Direct Contact",
    to: DIRECT_CONTACT_EMAIL,
    subject: "Portfolio inquiry — inz.lol",
  },
  support: {
    label: "Direct Contact",
    to: DIRECT_CONTACT_EMAIL,
    subject: "Portfolio inquiry — inz.lol",
  },
};

export function parseContactChannel(value: string | null | undefined): ContactChannel {
  if (value === "support") return "support";
  return "customer-service";
}
