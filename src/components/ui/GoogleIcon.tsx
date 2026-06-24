import type { SVGProps } from "react";

export function GoogleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="#4285F4"
        d="M22.5 12.2c0-.7-.06-1.4-.18-2.06H12v3.9h5.9a5 5 0 0 1-2.18 3.3v2.74h3.52c2.06-1.9 3.26-4.7 3.26-7.88Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.94 0 5.42-.97 7.22-2.64l-3.52-2.73c-.98.66-2.23 1.05-3.7 1.05-2.85 0-5.26-1.92-6.12-4.5H2.24v2.82A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.88 14.18a6.6 6.6 0 0 1 0-4.2V7.16H2.24a11 11 0 0 0 0 9.84l3.64-2.82Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.5c1.6 0 3.04.55 4.18 1.62l3.12-3.12A11 11 0 0 0 2.24 7.16L5.88 10c.86-2.58 3.27-4.5 6.12-4.5Z"
      />
    </svg>
  );
}
