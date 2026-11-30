const paths: Record<string, string> = {
  ios: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm3 17h2",
  android: "M7 9h10v8a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9Zm0 0a5 5 0 0 1 10 0M9 4l1 2m5-2-1 2M4 10v5m16-5v5",
  web: "M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01",
  scrum: "M4 12a8 8 0 1 1 3 6.2M4 12V7m0 5h5",
  tests: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 14h8",
  cicd: "M4 7h11l-3-3m3 3-3 3M20 17H9l3 3m-3-3 3-3",
  mail: "M3 6h18v12H3zM3 6l9 7 9-7",
  phone: "M5 3h4l2 5-3 2a11 11 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z",
  chat: "M4 5h16v11H9l-5 4V5Z",
  pin: "M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  arrow: "M5 12h14m-6-6 6 6-6 6",
};

export function Icon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
