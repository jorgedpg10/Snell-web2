/* eslint-disable @next/next/no-img-element */
// Logo e isotipo oficiales de Snell (fondos transparentes, en /public).

export function Isotipo({ className = "h-10 w-10" }: { className?: string }) {
  return <img src="/snell-isotipo.webp" alt="" width={192} height={192} className={className} aria-hidden="true" />;
}

export function Logo({ className = "h-6 w-auto" }: { className?: string }) {
  return <img src="/snell-logo.webp" alt="Snell" width={400} height={83} className={className} fetchPriority="high" />;
}

export function LogoFull({ className = "w-full h-auto" }: { className?: string }) {
  return (
    <img src="/snell-logo-full.webp" alt="Snell" width={900} height={382} className={className} loading="lazy" decoding="async" />
  );
}
