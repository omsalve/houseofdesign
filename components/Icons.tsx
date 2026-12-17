type P = { className?: string };

export function ArrowRight({ className }: P) {
  return (
    <svg viewBox="0 0 24 12" className={`arrow h-3 w-6 ${className ?? ""}`} fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
      <path d="M0 6h22.5M17 .75 22.5 6 17 11.25" />
    </svg>
  );
}

export function ArrowUpRight({ className }: P) {
  return (
    <svg viewBox="0 0 16 16" className={`arrow size-4 ${className ?? ""}`} fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
      <path d="M2 14 14 2M5 2h9v9" />
    </svg>
  );
}

export function WhatsApp({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={`size-[1.1rem] ${className ?? ""}`} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.2 19.8 5.3 16A8.4 8.4 0 1 1 8 18.7Z" />
      <path d="M9 8.6c.2-.5.5-.6.8-.6h.5l.9 2-.6.8c.4.9 1.4 1.9 2.4 2.4l.8-.6 2 .9v.5c0 .3-.1.6-.6.8-.9.4-2.3.2-3.9-1.1-1.4-1.1-2.5-2.7-2.6-3.8 0-.5.1-.9.3-1.3Z" />
    </svg>
  );
}
