const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function FoilRollIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" {...base} {...props}>
      <ellipse cx="12" cy="7" rx="7" ry="3" />
      <path d="M5 7v10c0 1.66 3.13 3 7 3s7-1.34 7-3V7" />
      <ellipse cx="12" cy="7" rx="2.4" ry="1.1" />
    </svg>
  );
}

export function DigitalIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" {...base} {...props}>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
      <path d="M7 9l2 2-2 2M13 13h4" />
    </svg>
  );
}

export function UvIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" {...base} {...props}>
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.4 5.6l-2 2M7.6 16.4l-2 2M18.4 18.4l-2-2M7.6 7.6l-2-2" />
    </svg>
  );
}

export function RollerIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" {...base} {...props}>
      <rect x="2" y="8" width="16" height="8" rx="4" />
      <path d="M18 10h2a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2h-2" />
    </svg>
  );
}

export function SheetIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" {...base} {...props}>
      <rect x="4" y="3" width="13" height="13" rx="1.5" />
      <rect x="7" y="7" width="13" height="13" rx="1.5" />
    </svg>
  );
}

export function SnowflakeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" {...base} {...props}>
      <path d="M12 2.5v19M4.5 6.75l15 10.5M19.5 6.75l-15 10.5" />
      <path d="M12 6l-2 1.5M12 6l2 1.5M12 18l-2-1.5M12 18l2-1.5M6.4 9l.5 2.4L4.5 12.5M6.4 9l-2.4.6M17.6 9l-.5 2.4 2.4 1.1M17.6 9l2.4.6M6.4 15l.5-2.4-2.3-1.1M17.6 15l-.5-2.4 2.3-1.1" />
    </svg>
  );
}

export function InkDropIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" {...base} {...props}>
      <path d="M12 2.5c3.5 4.2 6 7.6 6 10.8a6 6 0 1 1-12 0c0-3.2 2.5-6.6 6-10.8z" />
      <path d="M9.5 13.5a2.5 2.5 0 0 0 2.5 2.5" />
    </svg>
  );
}

export function BrushIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" {...base} {...props}>
      <path d="M14.5 3.5l6 6-7.5 7.5-6-6z" />
      <path d="M13 8l3 3M7 15c-1.5 0-2.5 1-2.5 2.5S3.5 20 2 20c1.8.6 4.6.4 5.8-.8A3 3 0 0 0 9 17c0-1-.9-2-2-2z" />
    </svg>
  );
}

export function LampIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" {...base} {...props}>
      <path d="M8.5 9.5a3.5 3.5 0 1 1 7 0c0 1.7-1 2.4-1.75 3.25-.5.55-.75 1.1-.75 1.75h-2c0-.65-.25-1.2-.75-1.75C9.5 11.9 8.5 11.2 8.5 9.5z" />
      <path d="M10 17h4M10.7 19h2.6" />
      <path d="M12 2.5v1.3M18 5l-1 1M6 5l1 1" />
    </svg>
  );
}

export function ShieldIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" {...base} {...props}>
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export function BoxIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" {...base} {...props}>
      <path d="M3 8l9-5 9 5-9 5-9-5z" />
      <path d="M3 8v8l9 5 9-5V8M12 13v8" />
    </svg>
  );
}

export function TruckIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" {...base} {...props}>
      <path d="M2 7h11v9H2z" />
      <path d="M13 10h4l4 3v3h-8v-6z" />
      <circle cx="6" cy="18" r="1.6" />
      <circle cx="17" cy="18" r="1.6" />
    </svg>
  );
}

export const productIcons = {
  "Hot Stamping Foils": FoilRollIcon,
  "Cold Foils": SnowflakeIcon,
  "Digital Foils": DigitalIcon,
  "UV Foils": UvIcon,
  "UV Inks": InkDropIcon,
  "Water-Based Inks": InkDropIcon,
  "UV Varnishes": BrushIcon,
  "Water-Based Varnishes": BrushIcon,
  "UV Curing Lamps": LampIcon,
  "IR Drying Lamps": LampIcon,
  "Silicone Rubber Roller": RollerIcon,
  "Silicone Rubber Sheet": SheetIcon,
};

export const categoryIcons = {
  "stamping-foils": FoilRollIcon,
  inks: InkDropIcon,
  varnishes: BrushIcon,
  "uv-ir-lamps": LampIcon,
  "silicone-rubber": RollerIcon,
};

export const valuePropIcons = [ShieldIcon, BoxIcon, TruckIcon];
