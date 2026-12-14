import { icons } from './icons.js';

/** 24 x 24 line icon. Pass `name` (see icons.js), or `d` for a path that is computed at runtime. */
export default function Icon({ name, d = icons[name], size = 20, color = '#FFFFFF', strokeWidth = 1.9, style }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={style}
    >
      <path d={d} />
    </svg>
  );
}
