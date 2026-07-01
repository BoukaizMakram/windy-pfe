interface LogoProps {
  size?: number;
}

/** Abstract Enprico "E" mark — rounded square with three rounded bars. */
export function Logo({ size = 38 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Enprico"
    >
      <rect width="40" height="40" rx="12" fill="#17171b" />
      <rect x="11" y="12" width="18" height="3.4" rx="1.7" fill="#ffffff" />
      <rect x="11" y="18.3" width="12.5" height="3.4" rx="1.7" fill="#ffffff" />
      <rect x="11" y="24.6" width="18" height="3.4" rx="1.7" fill="#ffffff" />
    </svg>
  );
}
