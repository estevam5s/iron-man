/** Marca do projeto: anel de seis segmentos com núcleo triangular. Arquivos em public/brand. */
export function Logo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <path className="fill-accent" d="M21.83 9.16A25 25 0 0 1 42.17 9.16L39.12 16.01A17.5 17.5 0 0 0 24.88 16.01ZM46.69 11.77A25 25 0 0 1 56.86 29.39L49.40 30.17A17.5 17.5 0 0 0 42.29 17.84ZM56.86 34.61A25 25 0 0 1 46.69 52.23L42.29 46.16A17.5 17.5 0 0 0 49.40 33.83ZM42.17 54.84A25 25 0 0 1 21.83 54.84L24.88 47.99A17.5 17.5 0 0 0 39.12 47.99ZM17.31 52.23A25 25 0 0 1 7.14 34.61L14.60 33.83A17.5 17.5 0 0 0 21.71 46.16ZM7.14 29.39A25 25 0 0 1 17.31 11.77L21.71 17.84A17.5 17.5 0 0 0 14.60 30.17Z" />
      <path fill="currentColor" fillRule="evenodd" d="M32.00 45.00L20.74 25.50L43.26 25.50ZM32.00 37.20L27.50 29.40L36.50 29.40Z" />
    </svg>
  );
}
