import { Link } from '../router';
import { SITE } from '../data/site';

// Знак — треуголка с кокардой. Рисуется линиями, цвет берёт из темы.
export function LogoMark({ size = 28 }) {
  return (
    <svg
      className="site-logo__mark"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3 22C5 13 10 8 16 12c6-4 11 1 13 10-5-3-9-3-13 0-4-3-8-3-13 0z" />
      <circle cx="16" cy="17" r="2" />
      <path d="M6 27h20" />
    </svg>
  );
}

export default function Logo() {
  return (
    <Link className="site-logo" to="/">
      <LogoMark />
      <span>{SITE.name}</span>
      <span className="site-logo__tag">{SITE.tagline}</span>
    </Link>
  );
}
