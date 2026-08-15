// Small hand-drawn icon set kept as inline SVG so the project has no icon
// library dependency. Each icon accepts standard svg props (className, etc).

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function DumbbellIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M4 9v6M2.5 10.5v3M7 7v10" />
      <path d="M20 9v6M21.5 10.5v3M17 7v10" />
      <path d="M7 12h10" />
    </svg>
  );
}

export function PulseIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M2 12h4l2 6 4-16 2 10h8" />
    </svg>
  );
}

export function ScaleIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M12 3v18M7 8H2l2.5 5L2 18M22 8h-5l2.5 5L17 18M4 18h6M14 18h6" />
    </svg>
  );
}

export function FlameIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M12 3c1 3-2 4-2 7a4 4 0 0 0 8 0c0-1-.5-2-1-2 .3 2-1 3-2 3-1.5 0-2-1.3-1-3-2 .5-4 2.5-4 5a5 5 0 0 0 10 0c0-5-3-6-2-10-2 1-4 3-6 0Z" />
    </svg>
  );
}

export function TargetIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function TrendIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M3 17l6-6 4 4 8-9" />
      <path d="M15 6h6v6" />
    </svg>
  );
}

export function PinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M12 21s7-6.5 7-11.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.3" />
    </svg>
  );
}

export function ChatIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M4 5h16v11H8l-4 4V5Z" />
    </svg>
  );
}

export function PhoneIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M6 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 12l5 2v3a2 2 0 0 1-2 2C10.5 19 5 13.5 5 6a2 2 0 0 1 1-3Z" />
    </svg>
  );
}

export function WhatsappIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M6.5 17.5 4 20l2.6-.7A8.5 8.5 0 1 0 4 12a8.4 8.4 0 0 0 1.2 4.4Z" />
      <path d="M9 9.7c0-.6.6-1.7 1.2-1.7s1 1.5 1.3 2c.2.4 0 .6-.3 1-.4.4-.7.6-.4 1.2.3.6 1 1.4 1.7 2 .8.7 1.4.9 1.8.5.4-.4.6-.6 1.1-.4.4.1 1.7.8 2 1s.4.5.2.9c-.2.6-1.2 1.2-1.8 1.2-.9.1-1.7-.2-3.6-1.2-2.3-1.2-3.8-3.5-4-3.8-.2-.3-1.2-1.5-1.2-2.7Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M15 8.5h2V5.2h-2.3C12.4 5.2 11 6.7 11 9v2H9v3h2v6.8h3V14h2.3l.4-3H14V9.3c0-.5.3-.8.8-.8Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MenuIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

export function CloseIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M5 5l14 14M19 5 5 19" />
    </svg>
  );
}

export function ArrowIcon(props) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export const PROGRAM_ICONS = {
  dumbbell: DumbbellIcon,
  pulse: PulseIcon,
  scale: ScaleIcon,
  flame: FlameIcon,
};

export const WHY_ICONS = {
  target: TargetIcon,
  trend: TrendIcon,
  pin: PinIcon,
  chat: ChatIcon,
};
