import type { SVGProps } from "react";
import type { ServiceId, SocialIcon } from "../data/site";

type IconProps = SVGProps<SVGSVGElement>;

const stroke = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export const ArrowUpRight = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M7 17 17 7M8.5 7H17v8.5" />
  </svg>
);

export const ArrowDownLeft = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M17 7 7 17M15.5 17H7V8.5" />
  </svg>
);

export const ArrowRight = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

export const ArrowDown = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M12 4v16M6 14l6 6 6-6" />
  </svg>
);

export const ArrowUp = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M12 20V4M6 10l6-6 6 6" />
  </svg>
);

export const Plus = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const Close = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const Mail = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

export const Copy = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <rect x="9" y="9" width="11" height="11" rx="2.5" />
    <path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15" />
  </svg>
);

export const Check = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const Sparkle = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
    <path
      fill="currentColor"
      d="M12 2c.6 5.2 2.8 7.4 8 8-5.2.6-7.4 2.8-8 8-.6-5.2-2.8-7.4-8-8 5.2-.6 7.4-2.8 8-8Z"
    />
  </svg>
);

export const MapPin = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.3" />
  </svg>
);

export const Clock = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);

export const WhatsApp = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <path d="M3.6 20.4 4.9 16A8.6 8.6 0 1 1 8 19.2l-4.4 1.2Z" />
    <path
      fill="currentColor"
      stroke="none"
      d="M9.3 7.9c.2-.4.5-.4.8-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.1.2-.1.4 0 .5.6 1 1.4 1.8 2.4 2.4.2.1.4.1.5 0l.6-.6c.2-.2.4-.2.6-.1l1.7.7c.3.1.4.3.4.5v.5c0 .3 0 .6-.5.8-.6.3-1.6.5-2.9-.1a10.4 10.4 0 0 1-4.7-4.7c-.6-1.3-.4-2.3-.1-2.9Z"
    />
  </svg>
);

export const Github = (p: IconProps) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" {...p}>
    <path
      fill="currentColor"
      d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
    />
  </svg>
);

export const Linkedin = (p: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
    <path
      fill="currentColor"
      d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0h.01Z"
    />
  </svg>
);

export const Instagram = (p: IconProps) => (
  <svg {...stroke} {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export function SocialGlyph({ icon, ...p }: IconProps & { icon: SocialIcon }) {
  if (icon === "github") return <Github {...p} />;
  if (icon === "linkedin") return <Linkedin {...p} />;
  return <Instagram {...p} />;
}

export function ServiceIcon({ id, ...p }: IconProps & { id: ServiceId }) {
  switch (id) {
    case "landing":
      return (
        <svg {...stroke} {...p}>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M3 8.5h18M7 12.5h6M7 15.5h4" />
          <circle cx="16.5" cy="14" r="2" />
        </svg>
      );
    case "web":
      return (
        <svg {...stroke} {...p}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3Z" />
        </svg>
      );
    case "ecommerce":
      return (
        <svg {...stroke} {...p}>
          <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" />
          <path d="M9 10V7a3 3 0 0 1 6 0v3" />
        </svg>
      );
    case "app":
      return (
        <svg {...stroke} {...p}>
          <rect x="3" y="3" width="18" height="18" rx="2.5" />
          <path d="M9 3v18M13 8h5M13 12h5M13 16h3" />
        </svg>
      );
    case "ia":
      return (
        <svg {...stroke} {...p}>
          <path d="M10 3.5c.5 4.2 2.3 6 6.5 6.5-4.2.5-6 2.3-6.5 6.5-.5-4.2-2.3-6-6.5-6.5 4.2-.5 6-2.3 6.5-6.5Z" />
          <path d="M18 14.5c.2 1.8 1 2.6 2.8 2.8-1.8.2-2.6 1-2.8 2.8-.2-1.8-1-2.6-2.8-2.8 1.8-.2 2.6-1 2.8-2.8Z" />
        </svg>
      );
    case "redesign":
      return (
        <svg {...stroke} {...p}>
          <path d="M4.5 17a8.5 8.5 0 1 1 15 0" />
          <path d="m12 13 4-4" />
          <circle cx="12" cy="13" r="1.2" />
        </svg>
      );
  }
}
