import React from "react";

export type IconName =
  | "phone"
  | "mail"
  | "pin"
  | "telegram"
  | "whatsapp"
  | "viber"
  | "facebook"
  | "linkedin"
  | "check"
  | "cross"
  | "arrow-right"
  | "arrow-down"
  | "megaphone"
  | "code"
  | "chart"
  | "pen"
  | "search"
  | "layers"
  | "briefcase"
  | "bolt"
  | "key"
  | "users"
  | "clock"
  | "shield"
  | "doc"
  | "target"
  | "compass"
  | "note"
  | "gear";

const paths: Record<IconName, React.ReactNode> = {
  phone: (
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.22a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  telegram: (
    <>
      <path d="m22 2-11 11" />
      <path d="M22 2 15 22l-4-9-9-4 20-7z" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3z" />
      <path d="M8.9 8.4c.3-.7 1.2-.7 1.5-.1l.6 1.2c.2.4.1.8-.2 1.1l-.4.4c.5 1 1.4 1.9 2.4 2.4l.4-.4c.3-.3.7-.4 1.1-.2l1.2.6c.6.3.6 1.2-.1 1.5l-.8.5c-.5.3-1.1.3-1.6.1a8.8 8.8 0 0 1-4-4c-.2-.5-.2-1.1.1-1.6l.8-1.5z" />
    </>
  ),
  viber: (
    <>
      <path d="M12 3c5 0 9 3.4 9 7.7 0 4.2-4 7.6-9 7.6-.8 0-1.6-.1-2.3-.3L6 20v-2.8C4.2 15.8 3 13.8 3 10.7 3 6.4 7 3 12 3z" />
      <path d="M9.6 9.2a4 4 0 0 1 4.8 0" />
      <path d="M8.2 7.6a6.4 6.4 0 0 1 7.6 0" />
      <path d="M12 12.4v.01" />
    </>
  ),
  facebook: (
    <path d="M15.5 3H13a4.5 4.5 0 0 0-4.5 4.5V10H5.5v4h3v7h4v-7h3.2l.8-4h-4V8a1 1 0 0 1 1-1h2.5V3z" />
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 11v6" />
      <path d="M8 7.5v.01" />
      <path d="M12 17v-4.2c0-1 .8-1.8 1.8-1.8s2 .8 2 1.8V17" />
    </>
  ),
  check: <path d="m20 6-11 11-5-5" />,
  cross: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
  "arrow-right": (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  "arrow-down": (
    <>
      <path d="M12 5v14" />
      <path d="m6 13 6 6 6-6" />
    </>
  ),
  megaphone: (
    <>
      <path d="M21 4 7 9H4a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h3l14 5V4z" />
      <path d="M8 15.5V18a2.5 2.5 0 0 0 5 0v-1" />
    </>
  ),
  code: (
    <>
      <path d="m16 18 6-6-6-6" />
      <path d="m8 6-6 6 6 6" />
    </>
  ),
  chart: (
    <>
      <path d="M18 20V10" />
      <path d="M12 20V4" />
      <path d="M6 20v-6" />
      <path d="M2 20h20" />
    </>
  ),
  pen: (
    <>
      <path d="m12 19 7-7 3 3-7 7-3-3z" />
      <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      <path d="m2 2 7.6 7.6" />
      <circle cx="11" cy="11" r="2" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
      <path d="M11 8v3l2 2" />
    </>
  ),
  layers: (
    <>
      <path d="m12 2 10 5-10 5L2 7l10-5z" />
      <path d="m2 12 10 5 10-5" />
      <path d="m2 17 10 5 10-5" />
    </>
  ),
  briefcase: (
    <>
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      <path d="M2 13h20" />
    </>
  ),
  bolt: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />,
  key: (
    <>
      <circle cx="7.5" cy="15.5" r="4.5" />
      <path d="m10.8 12.2 8.7-8.7" />
      <path d="m15 7 2.5 2.5" />
      <path d="m18.5 3.5 2 2" />
    </>
  ),
  users: (
    <>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 11.5 2 2 4-4" />
    </>
  ),
  doc: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
      <path d="M14 2v6h6" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2z" />
    </>
  ),
  note: (
    <>
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M6 12h.01" />
      <path d="M18 12h.01" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 2v3" />
      <path d="M12 19v3" />
      <path d="m4.9 4.9 2.2 2.2" />
      <path d="m16.9 16.9 2.2 2.2" />
      <path d="M2 12h3" />
      <path d="M19 12h3" />
      <path d="m4.9 19.1 2.2-2.2" />
      <path d="m16.9 7.1 2.2-2.2" />
    </>
  ),
};

export function Icon({
  name,
  size = 24,
  className = "",
  strokeWidth = 2,
}: {
  name: IconName;
  size?: number;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

/** Ромб-разделитель для бегущих строк */
export function Diamond({ size = 10, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 10 10" className={className} aria-hidden="true">
      <rect x="1.6" y="1.6" width="6.8" height="6.8" transform="rotate(45 5 5)" fill="currentColor" />
    </svg>
  );
}
