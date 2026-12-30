export function LogoMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2.8c3.9 2.2 6.2 5.9 6.2 9.7 0 4.2-2.7 7.4-6.2 8.7-3.5-1.3-6.2-4.5-6.2-8.7 0-3.8 2.3-7.5 6.2-9.7Z"
          stroke="#031416"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M12 7.4v8.2M8.4 11.5h7.2"
          stroke="#031416"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

export function Logo({ subtitle = true }: { subtitle?: boolean }) {
  return (
    <span className="brand">
      <LogoMark />
      <span>
        Medical Facilitation
        {subtitle && <span className="brand-sub">International care coordination</span>}
      </span>
    </span>
  );
}
